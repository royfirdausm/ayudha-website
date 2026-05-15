import { EQUIPMENT_SEED_DATA } from './equipmentData';
import { projectId } from './supabase/info';

// This script migrates the hardcoded equipment data to the Supabase backend
export async function migrateEquipmentData(accessToken: string) {
  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-9cd2c54d`;

  let successCount = 0;
  let errorCount = 0;
  const errors: string[] = [];

  for (const item of EQUIPMENT_SEED_DATA) {
    try {
      const response = await fetch(`${serverUrl}/equipment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          name: item.name,
          category: item.category,
          description: item.description,
          price: item.price,
          image: item.image || '',
        }),
      });

      if (response.ok) {
        successCount++;
      } else {
        errorCount++;
        const error = await response.json();
        errors.push(`Failed to migrate ${item.name}: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      errorCount++;
      errors.push(`Exception migrating ${item.name}: ${error}`);
    }
  }

  return {
    total: EQUIPMENT_SEED_DATA.length,
    successCount,
    errorCount,
    errors,
  };
}
