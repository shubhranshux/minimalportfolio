import sharp from 'sharp';

async function cropLogo() {
  try {
    const inputBuffer = await sharp('public/logo.png').toBuffer();
    
    await sharp(inputBuffer)
      .trim() // Automatically crops away transparent borders
      .toFile('public/logo.png');
      
    console.log('Logo cropped successfully!');
  } catch (err) {
    console.error('Error cropping logo:', err);
  }
}

cropLogo();
