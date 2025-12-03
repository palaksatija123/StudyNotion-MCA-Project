const cloudinary = require("cloudinary").v2;

exports.uploadImageToCloudinary = async (file, folder, height, quality) => {
  try {
    const options = { folder };
    if (height) options.height = height;
    if (quality) options.quality = quality;

    // options.resource_type = 'auto';
    options.resource_type = "auto";
    return await cloudinary.uploader.upload(file.tempFilePath, options);
  } catch (error) {
    console.log("Error While Uploading Image");
    console.log(error);
  }
};

// Function to delete a resource by public ID
exports.deleteResourceFromCloudinary = async (url) => {
  if (!url) return;

  try {
    const result = await cloudinary.uploader.destroy(url);
    console.log(`Deleted Resource with Public ID: ${url}`);
    console.log("Delete Resource Result = ", result);
    return result;
  } catch (error) {
    console.error(`Error Deleting Resource with Public ID ${url}:`, error);
    throw error;
  }
};
