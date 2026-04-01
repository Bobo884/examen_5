"use client"

import {useEffect, useState} from "react";

export default function Personajes() {
const [Personaje, setPersonaje] = useState("Cargando...");
useEffect(() => {
  const url = "https://rickandmortyapi.com/api/character";
  fetch (url).then (res => res.json ()).then(data => {
    console.log(data)
    setPersonaje(data.main.per);
  });

}, []);
return <p className=" p-2">Descripcion: {Personaje}</p>;

}