import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";

const app = new Hono();

// Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Middleware to verify admin authentication
const verifyAdmin = async (c: any, next: any) => {
  const authHeader = c.req.header('Authorization');
  if (!authHeader) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  const token = authHeader.split(' ')[1];
  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error || !user) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  c.set('user', user);
  await next();
};

// Initialize storage bucket on startup
(async () => {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === 'make-9cd2c54d-equipment');

    if (!bucketExists) {
      await supabase.storage.createBucket('make-9cd2c54d-equipment', {
        public: true,
        fileSizeLimit: 5242880, // 5MB
      });
      console.log('Storage bucket created');
    }
  } catch (error) {
    console.error('Storage bucket setup error:', error);
  }
})();

// Health check endpoint
app.get("/make-server-9cd2c54d/health", (c) => {
  return c.json({ status: "ok" });
});

// ================= AUTH ENDPOINTS =================
// Admin login
app.post("/make-server-9cd2c54d/auth/login", async (c) => {
  try {
    const { email, password } = await c.req.json();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log('Login error:', error.message);
      return c.json({ error: error.message }, 400);
    }

    return c.json({
      user: data.user,
      session: data.session,
    });
  } catch (error) {
    console.log('Login catch error:', error);
    return c.json({ error: 'Login failed' }, 500);
  }
});

// Create admin user (first time setup)
app.post("/make-server-9cd2c54d/auth/create-admin", async (c) => {
  try {
    const { email, password } = await c.req.json();

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { role: 'admin' }
    });

    if (error) {
      console.log('Create admin error:', error.message);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ user: data.user });
  } catch (error) {
    console.log('Create admin catch error:', error);
    return c.json({ error: 'Failed to create admin' }, 500);
  }
});

// ================= UPLOAD ENDPOINT =================
app.post("/make-server-9cd2c54d/upload", verifyAdmin, async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file');

    if (!file || !(file instanceof File)) {
      return c.json({ error: 'No file provided' }, 400);
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `equipment/${fileName}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    const { data, error } = await supabase.storage
      .from('make-9cd2c54d-equipment')
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.log('Upload error:', error);
      return c.json({ error: 'Upload failed' }, 500);
    }

    const { data: { publicUrl } } = supabase.storage
      .from('make-9cd2c54d-equipment')
      .getPublicUrl(filePath);

    return c.json({ url: publicUrl });
  } catch (error) {
    console.log('Upload catch error:', error);
    return c.json({ error: 'Upload failed' }, 500);
  }
});

// ================= EQUIPMENT ENDPOINTS =================
app.get("/make-server-9cd2c54d/equipment", async (c) => {
  try {
    const equipments = await kv.getByPrefix('equipment:');

    // Filter out items without id and sort by id (newest first)
    const validEquipments = equipments
      .filter((item: any) => item.id)
      .sort((a: any, b: any) => {
        const aTime = parseInt(a.id.split(':')[1] || '0');
        const bTime = parseInt(b.id.split(':')[1] || '0');
        return bTime - aTime; // Descending order (newest first)
      });

    return c.json({ equipments: validEquipments });
  } catch (error) {
    return c.json({ error: 'Failed to fetch equipment' }, 500);
  }
});

app.post("/make-server-9cd2c54d/equipment", verifyAdmin, async (c) => {
  try {
    const data = await c.req.json();
    const id = `equipment:${Date.now()}`;
    const equipmentWithId = { id, ...data };
    await kv.set(id, equipmentWithId);
    return c.json(equipmentWithId);
  } catch (error) {
    return c.json({ error: 'Failed to create equipment' }, 500);
  }
});

app.put("/make-server-9cd2c54d/equipment/:id", verifyAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    const data = await c.req.json();
    const equipmentWithId = { id, ...data };
    await kv.set(id, equipmentWithId);
    return c.json(equipmentWithId);
  } catch (error) {
    return c.json({ error: 'Failed to update equipment' }, 500);
  }
});

app.delete("/make-server-9cd2c54d/equipment/:id", verifyAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(id);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: 'Failed to delete equipment' }, 500);
  }
});

// ================= BLOG ENDPOINTS =================
app.get("/make-server-9cd2c54d/blog", async (c) => {
  try {
    const posts = await kv.getByPrefix('blog:');

    // Filter out items without id and sort by id (newest first)
    const validPosts = posts
      .filter((item: any) => item.id)
      .sort((a: any, b: any) => {
        const aTime = parseInt(a.id.split(':')[1] || '0');
        const bTime = parseInt(b.id.split(':')[1] || '0');
        return bTime - aTime;
      });

    return c.json({ posts: validPosts });
  } catch (error) {
    return c.json({ error: 'Failed to fetch blog posts' }, 500);
  }
});

app.post("/make-server-9cd2c54d/blog", verifyAdmin, async (c) => {
  try {
    const data = await c.req.json();
    const id = `blog:${Date.now()}`;
    const postWithId = { id, ...data };
    await kv.set(id, postWithId);
    return c.json(postWithId);
  } catch (error) {
    return c.json({ error: 'Failed to create blog post' }, 500);
  }
});

app.put("/make-server-9cd2c54d/blog/:id", verifyAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    const data = await c.req.json();
    const postWithId = { id, ...data };
    await kv.set(id, postWithId);
    return c.json(postWithId);
  } catch (error) {
    return c.json({ error: 'Failed to update blog post' }, 500);
  }
});

app.delete("/make-server-9cd2c54d/blog/:id", verifyAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(id);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: 'Failed to delete blog post' }, 500);
  }
});

// ================= CAREER ENDPOINTS =================
app.get("/make-server-9cd2c54d/careers", async (c) => {
  try {
    const careers = await kv.getByPrefix('career:');

    // Filter out items without id and sort by id (newest first)
    const validCareers = careers
      .filter((item: any) => item.id)
      .sort((a: any, b: any) => {
        const aTime = parseInt(a.id.split(':')[1] || '0');
        const bTime = parseInt(b.id.split(':')[1] || '0');
        return bTime - aTime;
      });

    return c.json({ careers: validCareers });
  } catch (error) {
    return c.json({ error: 'Failed to fetch careers' }, 500);
  }
});

app.post("/make-server-9cd2c54d/careers", verifyAdmin, async (c) => {
  try {
    const data = await c.req.json();
    const id = `career:${Date.now()}`;
    const careerWithId = { id, ...data };
    await kv.set(id, careerWithId);
    return c.json(careerWithId);
  } catch (error) {
    return c.json({ error: 'Failed to create career' }, 500);
  }
});

app.put("/make-server-9cd2c54d/careers/:id", verifyAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    const data = await c.req.json();
    const careerWithId = { id, ...data };
    await kv.set(id, careerWithId);
    return c.json(careerWithId);
  } catch (error) {
    return c.json({ error: 'Failed to update career' }, 500);
  }
});

app.delete("/make-server-9cd2c54d/careers/:id", verifyAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(id);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: 'Failed to delete career' }, 500);
  }
});

Deno.serve(app.fetch);