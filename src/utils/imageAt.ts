// placehold.co, like most image services, takes the size in the
// address: the same picture, 160x160 or 720x720, as WebP
export function imageAt(imageUrl: string, width: number) {
  return imageUrl.replace(/\d+x\d+/, `${width}x${width}/webp`);
}
