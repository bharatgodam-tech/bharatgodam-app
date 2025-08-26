import { authApi, warehouseApi } from "../service/api"

export const getwarehousename = async (id : string)=>{
     console.log('[Utils] Getting warehouse name for ID:', id);
     try {
         const warehouse = await warehouseApi.getWarehouseById(id);
         console.log('[Utils] Warehouse data received:', warehouse ? 'Yes' : 'No');
         
         if (warehouse && warehouse.warehouse_name) {
            console.log('[Utils] Found warehouse name:', warehouse.warehouse_name);
            return warehouse.warehouse_name;
         } else {
            console.log('[Utils] No warehouse name found in response');
            return 'Unknown Warehouse';
         }
     } catch (error) {
         console.error('[Utils] Error in getwarehousename:', error);
         return 'Error Loading';
     }
}

export const getUsername = async (id : string)=>{
    const user = await authApi.getUser(id);
    return user?.firstName||'Unknown';
}