import { useState } from "react";
import { CardList } from "./CardList";
import { useList } from "./useList";
import "./App.css";

export const App = () => {
  const {
    list,
    createItem,
    setItemTitle,
    toggleItem,
    deleteItem,
    autoFocusId,
  } = useList();

  return (
    <div className="app">
      <h1>Список покупок</h1>
      <CardList
        list={list}
        onItemTitleChange={setItemTitle}
        onItemToggle={toggleItem}
        onItemDelete={deleteItem}
        autoFocusId={autoFocusId}
      />
      <button className="create-button" onClick={createItem}>
        Новый элемент
      </button>
    </div>
  );
};
