import { useState } from "react";

export function useList() {
  const [list, setList] = useState([]);
  const [autoFocusId, setAutoFocusId] = useState(null);

  /** Создать новый элемент. */
  const createItem = () => {
    const newItem = {
      id: Date.now(),
      title: "",
      done: false,
    };
    const newArray = [...list, newItem];

    setList(newArray);
    setAutoFocusId(newItem.id);
  };

  /**
   * Установить заголовок элемента.
   *
   * @param id - ID элемента.
   * @param title - Заголовок элемента.
   */
  const setItemTitle = (id, title) => {
    const updateList = list.map((item) => {
      if (item.id === id) {
        return { ...item, title };
      } else {
        return item;
      }
    });
    setList(updateList);
  };

  /**
   * Переключить выполненность элемента.
   *
   * @param id - ID элемента.
   */
  const toggleItem = (id) => {
    const updateList = list.map((item) => {
      if (item.id === id) {
        return { ...item, done: !item.done };
      } else {
        return item;
      }
    });
    setList(updateList);
  };

  /**
   * Удалить элемент.
   *
   * @param id - ID элемента.
   */
  const deleteItem = (id) => {
    const updateFilter = list.filter((item) => item.id !== id);
    setList(updateFilter);
  };

  return {
    list,
    createItem,
    setItemTitle,
    toggleItem,
    deleteItem,
    autoFocusId,
  };
}
