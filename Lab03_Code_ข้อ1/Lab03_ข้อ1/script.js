function loadXML() {
  let xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      parseXML(this.responseXML);//*****เรียกไฟล์ xml
    }
  };
  xhttp.open("GET", "movie.xml", true);
  xhttp.send();
}

function parseXML(xml) {
  let movieList = xml.getElementsByTagName("movie");

  let container = document.getElementById("xmlDataContainer");
  container.innerHTML = "";

  for (let i = 0; i < movieList.length; i++) {
    let title = movieList[i].getElementsByTagName("title")[0].textContent;
    let genre = movieList[i].getElementsByTagName("genre")[0].textContent;
    let year = movieList[i].getElementsByTagName("year")[0].textContent;
    let director = movieList[i].getElementsByTagName("director")[0].textContent;
    let duration = movieList[i].getElementsByTagName("duration")[0].textContent;
    let cast = movieList[i].getElementsByTagName("actor");
    let CastList = [];
    for (let j = 0; j < cast.length; j++) {
      CastList.push(cast[j].textContent);
    }

    let movieDiv = document.createElement("div");
    movieDiv.innerHTML =
      "<strong>Title:</strong> " + title + "<br>" +
      "<strong>Genre:</strong> " + genre + "<br>" +
      "<strong>Year:</strong> " + year + "<br>" +
      "<strong>Director:</strong> " + director + "<br>" +
      "<strong>Actors:</strong> " + CastList.join(", ") + "<br>" +
      "<strong>Duration:</strong> " + duration + " mins<br>";

    container.appendChild(movieDiv);
  }
}

