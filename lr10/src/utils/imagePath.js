export function imagePath(id) {
  const extension = ['gt7', 'tetris', 'horizon'].includes(id) ? 'jpg' : 'png';
  return '/products/' + id + '.' + extension;
}
