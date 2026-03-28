export function getType (object) {
  return Array.isArray(object) && 'array' ||
    (typeof object === 'object' && object !== null) && 'object' ||
    (object === null) && 'null' ||
    (typeof object);
}
