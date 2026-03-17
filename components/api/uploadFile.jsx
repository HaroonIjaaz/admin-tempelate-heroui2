/* eslint-disable no-throw-literal */

import { isValidFileType } from './isValidType';
import { axiosInstance } from './axiosInstance';
import { imageUpload, FileUpload, DocUpload } from './ApiRoutesFile';
const header = {
  'Content-Type': 'multipart/form-data',
  // "x-auth-token": token,
};
export const uploadFile = async (file, header2 = header) => {
  try {
    const check = isValidFileType(file);
    if (!check) {
      throw {
        message:
          '!Invalid file type. Please upload a valid image file. you can only select the jpg, jpeg, png, svg',
      };
    }
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
    };
    // const compressedFile = await imageCompression(file, options);
    const formData = new FormData();
    formData.append('image', file);
    const response = await axiosInstance.post(imageUpload, formData, {
      headers: header2,
    });

    return response;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
};
export const uploadDoc = async (file, header2) => {
  try {
    // const check = isValidFileType(file, ['docx', 'pdf'])
    // if (!check) {
    //   throw {
    //     message:
    //       '!Invalid file type. Please upload a valid image file. you can only select the docx, pdf'
    //   }
    // }

    const formData = new FormData();
    formData.append('file', file);
    const response = await axiosInstance.post(DocUpload, formData, {
      headers: header2,
    });

    return response;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
};
