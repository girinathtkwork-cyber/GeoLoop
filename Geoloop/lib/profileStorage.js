import 'react-native-url-polyfill/auto';
import { decode } from 'base64-arraybuffer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const AVATAR_BUCKET = process.env.EXPO_PUBLIC_SUPABASE_AVATAR_BUCKET || 'avatars';

const supabase = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

async function restoreStoredSession() {
  let sessionJson = null;
  try {
    sessionJson = await AsyncStorage.getItem('@geoloop_session');
  } catch {
    return;
  }

  if (!sessionJson) return;

  let session = null;
  try {
    session = JSON.parse(sessionJson);
  } catch {
    return;
  }
  if (session?.access_token && session?.refresh_token) {
    await supabase.auth.setSession({
      access_token: session.access_token,
      refresh_token: session.refresh_token,
    });
  }
}

function getFileExtension(uri) {
  const cleanUri = uri.split('?')[0];
  const extension = cleanUri.split('.').pop()?.toLowerCase();
  return extension && extension.length <= 5 ? extension : 'jpg';
}

function getContentType(extension) {
  if (extension === 'png') return 'image/png';
  if (extension === 'webp') return 'image/webp';
  return 'image/jpeg';
}

export function canUploadProfileImages() {
  return Boolean(supabase);
}

export async function uploadProfileImage(userId, asset) {
  if (!supabase) {
    throw new Error('Supabase Storage is not configured in the app.');
  }

  if (!asset?.uri || !asset?.base64) {
    throw new Error('Selected image could not be read.');
  }

  await restoreStoredSession();

  const extension = getFileExtension(asset.uri);
  const filePath = `${userId}/avatar-${Date.now()}.${extension}`;
  const contentType = asset.mimeType || getContentType(extension);

  const { error } = await supabase.storage
    .from(AVATAR_BUCKET)
    .upload(filePath, decode(asset.base64), {
      contentType,
      upsert: true,
    });

  if (error) {
    throw new Error(error.message || 'Failed to upload profile image.');
  }

  const { data } = supabase.storage.from(AVATAR_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}
