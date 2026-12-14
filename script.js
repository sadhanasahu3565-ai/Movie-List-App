
let movieinput = document.getElementById("movie")
let addbtn = document.getElementById("addbtn")
let movielist = document.getElementById("movielist")
let result = document.getElementById("result")
let movies = []

let sdata = localStorage.getItem("movies");
movies = JSON.parse(sdata) || []

function displaymovies() {
    movielist.innerHTML = ""

    movies.forEach(function (movie, index) {
        movielist.innerHTML += `<li class="list-group-item d-flex justify-content-between">
            ${movie}
            <button class="btn btn-danger btn-sm" onclick="deletemovie(${index})">
                Delete
            </button>
        </li>`

    })
}
displaymovies();

addbtn.addEventListener("click", function (event) {
    event.preventDefault()
    let moviename = movieinput.value.trim()
    if (moviename !== "") {
        movies.push(moviename)
        localStorage.setItem("movies", JSON.stringify(movies))

        result.innerHTML = "movie add successfully!!!🎉🎉🎉"
        setTimeout(function () {
            result.innerHTML = ""
        }, 3000)
    }
    displaymovies()
    movieinput.value = ""

})
function deletemovie(index) {
    movies.splice(index, 1);

    localStorage.setItem("movies", JSON.stringify(movies));

    displaymovies();
}

// Page load par movies show karna
// displaymovies();
