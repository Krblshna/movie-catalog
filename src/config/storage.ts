import { storageRefreshName, storageTokenName } from "$/constants/storage";

const getByName = (key: string) => {
  const rawValue = window.localStorage.getItem(key);

  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue);
  } catch (e) {
    console.error("Ошибка парсинга токена", e);
    return rawValue;
  }
};

const storage = {
  getToken: () => getByName(storageTokenName),
  getRefresh: () => getByName(storageRefreshName),
};

export default storage;
