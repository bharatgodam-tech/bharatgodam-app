import { authApi, warehouseApi } from "../service/api"

export const getwarehousename = async (id : string)=>{
     const warehouse = await warehouseApi.getWarehouseById(id);
     return warehouse?.warehouse_name;
}

export const getUsername = async (id : string)=>{
    const user = await authApi.getUser(id);
    return user?.firstName||'Unknown';
}