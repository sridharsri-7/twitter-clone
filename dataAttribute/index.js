const galleryContainer = document.getElementById("gallery-container");

let isLiked = false;

let isRetweeted = false;

document.addEventListener("click", function (e) {
  if (e.target.dataset.heart) {
    isLiked = !isLiked;
    render();
  } else if (e.target.dataset.share) {
    isRetweeted = !isRetweeted;
    render();
  }
});

function render() {
  let heartClass = "";

  let retweetClass = "";
  if (isLiked) {
    heartClass = "liked";
  }

  if (isRetweeted) {
    retweetClass = "retweeted";
  }
  let htmlTag = `
  <div class="img-container">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNu0gDjAwREMHcPyRaI6ivZ91fn6ynm-_6OQ&s"
          alt="Man in front of dinosaur"
          id="image-1"
        />
        <div class="social-icons-container">
        
          <i class="fa-solid fa-heart ${heartClass}" data-heart="image-1"></i>

          <i class="fa-solid fa-share ${retweetClass}" data-share="image-1"></i>
        </div>
      </div>
      `;

  galleryContainer.innerHTML = htmlTag;
}

render();

// const e = {
//   target: {
//     dataSet : {
//       share: "image-1"
//     }
//   }
// }
