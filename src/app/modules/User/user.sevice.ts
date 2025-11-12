import { Doctor, Prisma, UserRole, UserStatus } from "@prisma/client";
import * as bcrypt from 'bcrypt'
import prisma from "../../../shared/prisma";
import { fileUploader } from "../../../helpars/fileUploader";
import { IFile } from "../../interfaces/file";
import { paginationHelper } from "../../../helpars/paginationHelper";
import { userSearchAbleFields } from "./user.constant";
import { IPaginationOptions } from "../../interfaces/pagination";
import { Request, Response } from "express";
import { IAuthUser } from "../../interfaces/usertype";

const createAdmin = async (req: any) => {
    const file = req.file;
    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file);
        req.body.admin.profilePhoto = uploadToCloudinary?.secure_url
    }
    const hashedPassword: string = await bcrypt.hash(req.body.password, 12)

    const userData = {
        email: req.body.admin.email,
        password: hashedPassword,
        role: UserRole.ADMIN
    }

    const result = await prisma.$transaction(async (transactionClient) => {
        await transactionClient.user.create({
            data: userData
        });

        const createdAdminData = await transactionClient.admin.create({
            data: req.body.admin
        });

        return createdAdminData;
    });

    return result;
};

const createDoctor = async (req:any) => {
    const file = req.file as IFile;

    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file);
        req.body.doctor.profilePhoto = uploadToCloudinary?.secure_url
    }

    const hashedPassword: string = await bcrypt.hash(req.body.password, 12)

    const userData = {
        email: req.body.doctor.email,
        password: hashedPassword,
        role: UserRole.DOCTOR
    }

    const result = await prisma.$transaction(async (transactionClient) => {
        await transactionClient.user.create({
            data: userData
        });

        const createdDoctorData = await transactionClient.doctor.create({
            data: req.body.doctor
        });

        return createdDoctorData;
    });

    return result;

};

const createPatient = async (req:Request) => {
       const file = req.file as IFile;

    if (file) {
        const uploadedProfileImage = await fileUploader.uploadToCloudinary(file);
        req.body.patient.profilePhoto = uploadedProfileImage?.secure_url;
    }

    const hashedPassword: string = await bcrypt.hash(req.body.password, 12)

    const userData = {
        email: req.body.patient.email,
        password: hashedPassword,
        role: UserRole.PATIENT
    }

    const result = await prisma.$transaction(async (transactionClient) => {
        await transactionClient.user.create({
            data: userData
        });

        const createdPatientData = await transactionClient.patient.create({
            data: req.body.patient
        });

        return createdPatientData;
    });

    return result;
}

const getAlldata = async (params: any, options: IPaginationOptions) => {
     const { page, limit, skip } = paginationHelper.calculatePagination(options);
    const { searchTerm, ...filterData } = params;

    const andCondions: Prisma.UserWhereInput[] = [];

    //console.log(filterData);
    if (params.searchTerm) {
        andCondions.push({
            OR: userSearchAbleFields.map(field => ({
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
    };

    const whereConditons: Prisma.UserWhereInput = andCondions.length > 0 ? { AND: andCondions } : {};

    const result = await prisma.user.findMany({
        where: whereConditons,
        skip,
        take: limit,
        orderBy: options.sortBy && options.sortOrder ? {
            [options.sortBy]: options.sortOrder
        } : {
            createdAt: 'desc'
        },
        select: {
            id: true,
            email: true,
            role: true,
            needPasswordChange: true,
            status: true,
            createdAt: true,
            updatedAt: true,
            patient: true,
            admin: true,
            doctor: true
        }
    });

    const total = await prisma.user.count({
        where: whereConditons
    });

    return {
        meta: {
            page,
            limit,
            total
        },
        data: result
    };
}

const chnageProfileStatus = async(id: string, status: UserRole) =>{
      const userData = await prisma.user.findUniqueOrThrow({
        where: {
            id
        }
    });

    const updateUserStatus = await prisma.user.update({
        where: {
            id
        },
        data: status
    });

    return updateUserStatus;
}

const getMyProfile = async (user: any) =>{
  const userInfo = await prisma.user.findFirstOrThrow({
    where:{
        email: user?.email,
         status: UserStatus.ACTIVE
    },
    select:{
            id: true,
            email: true,
            needPasswordChange: true,
            role: true,
            status: true
    }
  });

 let profileInfo;

 if(userInfo.role === UserRole.ADMIN){
   profileInfo = await prisma.admin.findUnique({
        where:{
            email:userInfo.email
        }
    })

 }else if(userInfo.role === UserRole.DOCTOR){
   profileInfo = await prisma.admin.findUnique({
        where:{
            email:userInfo.email
        }
    })
 }else if (userInfo.role === UserRole.PATIENT){
       profileInfo = await prisma.patient.findUnique({
        where:{
            email:userInfo.email
        }
    })
 }else if(userInfo.role === UserRole.SUPER_ADMIN){
   profileInfo = await prisma.doctor.findUnique({
        where:{
            email:userInfo.email
        }
    })
 };

 return {...userInfo, ...profileInfo}
};

const updateprofile = async(user:IAuthUser, req:Request)=>{
    const userInfo = await prisma.user.findFirstOrThrow({
        where:{
            email:user?.email,
             status: UserStatus.ACTIVE
        }
    });
const file = req.file as IFile;
   if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file);
        req.body.profilePhoto = uploadToCloudinary?.secure_url;
    };

let profileUpdate;
if(userInfo.role === UserRole.ADMIN){
 profileUpdate = await prisma.admin.update({
    where:{
        email:userInfo.email
    },
    data:req.body
 })
}else if(userInfo.role === UserRole.SUPER_ADMIN){
profileUpdate = await prisma.admin.update({
    where:{
        email:userInfo.email
    },
    data:req.body
})
}else if(userInfo.role === UserRole.DOCTOR){
profileUpdate = await prisma.doctor.update({
    where:{
        email: userInfo.email
    },
    data:req.body
})
}else if(userInfo.role === UserRole.PATIENT){
profileUpdate = await prisma.patient.update({
    where:{
        email: userInfo.email
    },
    data:req.body
})
}
return { ...profileUpdate};
}


export const userService = {
    createAdmin,
    createDoctor,
    getAlldata,
    createPatient,
    chnageProfileStatus,
    getMyProfile,
    updateprofile
}