// Membuat supabase/seed.sql dari data/seed.json.  Jalankan: npm run seed:sql
import { readFileSync, writeFileSync } from 'node:fs'

const d = JSON.parse(readFileSync(new URL('../data/seed.json', import.meta.url), 'utf8'))
const q = (v) => {
  if (v === null || v === undefined) return 'null'
  if (typeof v === 'number' || typeof v === 'boolean') return String(v)
  if (Array.isArray(v) && v.every((x) => typeof x === 'string')) return `array[${v.map(q).join(',')}]::text[]`
  if (typeof v === 'object') return `${q(JSON.stringify(v))}::jsonb`
  return `'${String(v).replace(/'/g, "''")}'`
}
const ins = (table, rows, cols, conflict) =>
  rows.length
    ? `insert into public.${table} (${cols.join(', ')}) values\n${rows
        .map((r) => `  (${cols.map((c) => q(r[c])).join(', ')})`)
        .join(',\n')}\non conflict ${conflict} do nothing;\n`
    : ''

let sql = `-- Data awal Rangka Event Rental (dibuat oleh scripts/make-seed.mjs). Semua data di sini adalah contoh.\n\n`
sql += ins('categories', d.categories, ['id', 'name', 'code', 'description', 'terms', 'art', 'sort'], '(id)')
sql += '\n' + ins('products', d.products, ['id', 'code', 'name', 'category_id', 'price', 'unit', 'min_order', 'stock_total', 'status', 'popularity', 'dimensions', 'material', 'note', 'description', 'art', 'image_url', 'is_active'], '(id)')
sql += '\n' + ins('projects', d.projects, ['id', 'name', 'event_type', 'location', 'year', 'description', 'scene', 'aspect', 'image_url', 'published', 'sort'], '(id)')
sql += '\n' + ins('project_items', d.projects.flatMap((p) => p.items.map((i) => ({ project_id: p.id, ...i }))), ['project_id', 'product_id', 'qty_label'], '(project_id, product_id)')
sql += '\n' + ins('posts', d.posts, ['id', 'title', 'category', 'published_at', 'read_minutes', 'excerpt', 'body', 'thumb', 'image_url', 'related', 'published'], '(id)')
sql += '\n' + ins('jobs', d.jobs, ['id', 'title', 'division', 'location', 'job_type', 'description', 'requirements', 'active', 'sort'], '(id)')
sql += `\nselect setval(pg_get_serial_sequence('public.jobs', 'id'), (select coalesce(max(id), 1) from public.jobs));\n`
writeFileSync(new URL('../supabase/seed.sql', import.meta.url), sql)
console.log('supabase/seed.sql ditulis:', d.products.length, 'produk,', d.projects.length, 'proyek,', d.posts.length, 'artikel')
