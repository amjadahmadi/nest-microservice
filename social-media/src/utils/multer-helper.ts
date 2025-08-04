import { diskStorage } from 'multer';
import { extname } from 'path';
import * as fs from 'fs';
import { BadRequestException } from '@nestjs/common';

/**
 * Create a dynamic multer storage engine with optional folder per DTO field (e.g., make, model).
 */
export function createMulterStorage(baseContext: string) {
  return diskStorage({
    destination: (req, file, cb) => {
      // Grab string fields from form data (not full DTO yet)
      const userId = (req as any).user?.sub; // ✅ Get userId from request
      console.log(req.body)
      if (!userId) {
        throw new BadRequestException('invalid ownerId');
      }

      const folderPath = `uploads/${baseContext}/${userId}`;

      fs.mkdirSync(folderPath, { recursive: true });

      // Optionally attach to req
      (req as any).folderPath = folderPath;

      cb(null, folderPath);
    },
    filename: (req, file, cb) => {
      const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = extname(file.originalname);
      cb(null, `${uniqueName}${ext}`);
    },
  });
}
