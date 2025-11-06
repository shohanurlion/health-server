import { Prisma, UserStatus } from "@prisma/client";
import { adminSearchAbleFields } from "./admin.constant";
import { paginationHelper } from "../../../helpars/paginationHelper";
import prisma from "../../../shared/prisma";
import { IAdminFilterRequest } from "./admin.interface";
import { IPaginationOptions } from "../../interfaces/pagination";


const getAllFromDB = async (params: IAdminFilterRequest, options: IPaginationOptions) => {
    const { page, limit, skip } = paginationHelper.calculatePagination(options);
    const { searchTerm, ...filterData } = params;
    const andCondions: Prisma.AdminWhereInput[] = [];

    //console.log(filterData);
    if (params.searchTerm) {
        andCondions.push({
            OR: adminSearchAbleFields.map(field => ({
                [field]: {
                    contains: params.searchTerm,
                    mode: 'insensitive'
                }
            }))
        })
    };

    if (Object.keys(filterData).length > 0) {
        andCondions.push({
            AND: Object.keys(filterData).map(key => ({
                [key]: {
                    equals: (filterData as any)[key]
                }
            }))
        })
    }

    andCondions.push({ isDeleted: false });

    //console.dir(andCondions, { depth: 'inifinity' })
    const whereConditons: Prisma.AdminWhereInput = { AND: andCondions }

    const result = await prisma.admin.findMany({
        where: whereConditons,
        skip,
        take: limit,
        orderBy: options.sortBy && options.sortOrder ? {
            [options.sortBy]: options.sortOrder
        } : {
            createdAt: 'desc'
        }
    });

    const total = await prisma.admin.count({
        where: whereConditons
    });
    return {
        meta: {page, limit, total},
        data: result
    } ;
};

const getAdminById = async (id: string) => {
    const result = await prisma.admin.findUnique({
        where: {
            id,  
            isDeleted: false
        }
});
    return result;
};

const adminDataUpdate = async (id: string, payload: Partial<Prisma.AdminUpdateInput>) => {
   await prisma.admin.findUniqueOrThrow({
        where: {
            id,
            isDeleted: false
        }
    });
    const result = await prisma.admin.update({
        where: {
            id  
    },
    data: payload
    });
    return result;
};

const softDeleted = async (id: string) => {
    const result = await prisma.$transaction(async (transactionClient) => {
        const deletedAdmin = await transactionClient.admin.update({
            where: {
                id,
                isDeleted: false
            },
            data: {
                isDeleted: true,
            }
        });
        const deletedUsers = await transactionClient.user.update({
            where: {
                email: deletedAdmin.email 
            },
            data: {
                status: UserStatus.DELETED
            }
        });
        return deletedAdmin;
    });
    return result;
};

const DeleteAdminById = async (id: string) => {
    const result = await prisma.$transaction(async (transactionClient) => {
        const deletedAdmin = await transactionClient.admin.delete({
            where: {
                id  
            }
        });
        const deletedUsers = await transactionClient.user.deleteMany({
            where: {
                email: deletedAdmin.email 
            }
        });
        return deletedAdmin;
    });
    return result;
};

export const AdminService = {
    getAllFromDB,
    getAdminById,
    adminDataUpdate,
    DeleteAdminById,
    softDeleted
}