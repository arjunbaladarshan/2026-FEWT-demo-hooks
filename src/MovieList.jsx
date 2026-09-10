import React, { useEffect, useState } from "react";

function MovieList() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/popular", {
      headers: {
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2Y2U2NzI1OThiMWI5NzFjNDFlNjczZDQxM2E5NjY2MyIsIm5iZiI6MTc4ODIzOTg4NC42MTc5OTk4LCJzdWIiOiI2YTk2NjAwYzFhMmFmODhhNmE4ZWE0NGUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.8xCPqsdf8ugYMIfOB4xhpiFGThv0kl9iO-ZjVawDN7I",
      },
    })
      .then((res) => res.json())
      .then((res) => {
        console.log("Recived Data = ", res);
        setData(res);
      });
  }, []);

  return (
    <div>
      <h1>List Of Movies</h1>
      <h2>Page = {data.page}</h2>
      <h2>Total Pages = {data.total_pages}</h2>
      <h2>Total Movies = {data.total_results}</h2>
      <ul>
        {data?.results?.map((mov) => {
          return (
            <li>
              {mov.title} -{" "}
              <img
                src={"https://image.tmdb.org/t/p/w92/" + mov.poster_path}
                width={"100px"}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default MovieList;
