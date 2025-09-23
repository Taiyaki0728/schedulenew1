const fs = require('fs');
const path = require('path');

// Next.jsのnode_modulesからフォント情報を確認
try {
  const nextFontPath = path.join(__dirname, 'node_modules', 'next', 'font', 'google');
  console.log('Next.js フォントパス:', nextFontPath);
  
  if (fs.existsSync(nextFontPath)) {
    const files = fs.readdirSync(nextFontPath);
    console.log('利用可能なファイル:', files);
  } else {
    console.log('next/font/google ディレクトリが見つかりません');
  }
  
  // Geistの確認
  try {
    const { Geist } = require('next/font/google');
    console.log('✅ Geist フォントは利用可能です');
  } catch (error) {
    console.log('❌ Geist フォントは利用不可:', error.message);
  }
  
  // Interの確認
  try {
    const { Inter } = require('next/font/google');
    console.log('✅ Inter フォントは利用可能です');
  } catch (error) {
    console.log('❌ Inter フォントは利用不可:', error.message);
  }
  
} catch (error) {
  console.error('エラー:', error.message);
} 