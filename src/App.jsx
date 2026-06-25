import axios from "axios";
import React, { useEffect, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";



export default function App() {
  const [search, setSearch] = useState("Merlin");
  const [data, setData] = useState();
  const getData = async function () {
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=8df60ba5&s=${search}`,
      );
      setData(res.data.Search);
      
    } catch (error) {
      
    }
  };
  useEffect(() => {
    getData();
  }, []);
  
  
  return (
    
    <div className="pt-[40px] flex flex-col items-center">
      <div className="w-[500px] h-[50px] border rounded-[10px] mx-auto mb-[40px] flex items-center justify-between pl-[20px]">
        <input
          className="outline-none w-full"
          type="text"
          placeholder="Search"
          onChange={(x) => {
            setSearch(x.target.value);
          }}
        />

        <IoSearchOutline
          onClick={() => {
            getData();
          }}
          className="text-white bg-black h-[50px] w-[50px] p-[10px] rounded-[10px]"
        />
      </div>
      <div className="grid grid-cols-4 gap-[20px] pb-[50px]">
        {data &&
          data.map((x) => {
            return (
              <div
                key={x.imdbID}
                style={{
                  width: "240px",
                  background: "#fff",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src={x.Poster}
                    alt={x.Title}
                    style={{
                      width: "100%",
                      height: "340px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.85), transparent 50%)",
                    }}
                  />

                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      right: "12px",
                      padding: "6px 12px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(10px)",
                      color: "#fff",
                      fontSize: "12px",
                      fontWeight: "600",
                      textTransform: "capitalize",
                    }}
                  >
                    {x.Type}
                  </span>

                  <div
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      left: "16px",
                      right: "16px",
                      color: "#fff",
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "18px",
                        fontWeight: "700",
                        lineHeight: "1.3",
                      }}
                    >
                      {x.Title}
                    </h3>

                    <p
                      style={{
                        margin: "4px 0 0",
                        fontSize: "14px",
                        opacity: 0.8,
                      }}
                    >
                      {x.Year}
                    </p>
                  </div>
                </div>

                <div style={{ padding: "16px" }}>
                  <a
                    href={`https://www.imdb.com/title/${x.imdbID}/`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "10px 14px",
                      borderRadius: "10px",
                      background: "#f5c518",
                      color: "#000",
                      fontSize: "14px",
                      fontWeight: "600",
                      textDecoration: "none",
                    }}
                  >
                    IMDb →
                  </a>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
