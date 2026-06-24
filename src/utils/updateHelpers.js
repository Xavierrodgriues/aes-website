// Small helper for immutably updating a deeply nested value inside the
// content object, given a path like ["home", "hero", 0, "title"].

export function getIn(obj, path) {
  return path.reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

export function setIn(obj, path, value) {
  if (path.length === 0) return value;
  const [head, ...rest] = path;

  if (Array.isArray(obj)) {
    const copy = obj.slice();
    copy[head] = setIn(obj[head], rest, value);
    return copy;
  }

  const copy = { ...obj };
  copy[head] = setIn(obj ? obj[head] : undefined, rest, value);
  return copy;
}

export function removeAt(obj, path, index) {
  const arr = getIn(obj, path);
  if (!Array.isArray(arr)) return obj;
  const copy = arr.slice();
  copy.splice(index, 1);
  return setIn(obj, path, copy);
}

export function addItem(obj, path, item) {
  const arr = getIn(obj, path) || [];
  const copy = arr.slice();
  copy.push(item);
  return setIn(obj, path, copy);
}

export function moveItem(obj, path, fromIndex, toIndex) {
  const arr = getIn(obj, path);
  if (!Array.isArray(arr)) return obj;
  if (toIndex < 0 || toIndex >= arr.length) return obj;
  const copy = arr.slice();
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return setIn(obj, path, copy);
}

export function makeId(prefix = "item") {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}
