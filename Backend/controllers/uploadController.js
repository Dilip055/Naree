import cloudinary from "../config/cloudinary.js";

const uploadConfig = {
  image: {
    resourceType: "image",
    folder: "my-app/images",
    formats: ["jpg", "jpeg", "png", "webp"],
  },

  video: {
    resourceType: "video",
    folder: "my-app/videos",
    formats: ["mp4", "mov", "webm"],
  },

  document: {
    resourceType: "raw",
    folder: "my-app/documents",
    formats: [
      "pdf",
      "doc",
      "docx",
      "xls",
      "xlsx",
      "csv",
    ],
  },
};

export const generateUploadSignature = async (req, res) => {
  try {
    const { category } = req.body;
    const config = uploadConfig[category];
    if (!config) {
      return res.status(400).json({success: false,message: "Invalid upload category"});
    }
    const timestamp = Math.floor(Date.now() / 1000);

    const paramsToSign = {timestamp,folder: config.folder,allowed_formats: config.formats};

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      process.env.CLOUDINARY_API_SECRET
    );

    return res.status(200).json({
      success: true,
      data: {
        signature,
        timestamp,
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        folder: config.folder,
        resourceType: config.resourceType,
        allowedFormats: config.formats,
      },
    });
  } catch (error) {
    console.error("Signature generation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate upload signature",
    });
  }
};