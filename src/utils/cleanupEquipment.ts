// Script to cleanup equipment items without ID
import { projectId, publicAnonKey } from './supabase/info';

export async function cleanupEquipmentWithoutId(accessToken: string) {
  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-9cd2c54d`;

  try {
    // Fetch all equipment
    const response = await fetch(`${serverUrl}/equipment`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });
    const data = await response.json();
    const equipments = data.equipments || [];

    // Find items without id
    const itemsWithoutId = equipments.filter((item: any) => !item.id);

    if (itemsWithoutId.length === 0) {
      return { message: 'Tidak ada item tanpa ID', count: 0 };
    }

    console.log(`Found ${itemsWithoutId.length} items without ID:`, itemsWithoutId);

    // Since we can't delete items without ID from frontend, we need to manually handle this
    // Return list for manual cleanup
    return {
      message: `Ditemukan ${itemsWithoutId.length} item tanpa ID yang perlu dihapus manual`,
      count: itemsWithoutId.length,
      items: itemsWithoutId,
    };
  } catch (error) {
    console.error('Error during cleanup:', error);
    throw error;
  }
}
