
const stars = document.querySelectorAll(".star");
const ratingText = document.getElementById("rating-text");
const feedback = document.getElementById("feedback");
const submitBtn = document.getElementById("submit-btn");
const message = document.getElementById("message");

let selectedRating = 0;

// Star rating selection
stars.forEach((star) => {

    star.addEventListener("click", () => {

        selectedRating = Number(star.dataset.value);

        updateStars(selectedRating);

        ratingText.innerText =
            `You selected ${selectedRating} out of 5 stars`;

    });

});

// Highlight selected stars
function updateStars(rating) {

    stars.forEach((star) => {

        const value = Number(star.dataset.value);

        if (value <= rating) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }

    });

}

// Submit feedback
submitBtn.addEventListener("click", () => {

    const feedbackText = feedback.value.trim();

    if (selectedRating === 0) {
        message.innerText = "Please select a star rating!";
        message.style.color = "red";
        return;
    }

    if (feedbackText === "") {
        message.innerText = "Please write your feedback!";
        message.style.color = "red";
        return;
    }

    message.style.color = "green";

    message.innerText =
        `Thank you! Your ${selectedRating}-star feedback has been submitted.`;

    feedback.value = "";
    selectedRating = 0;
    updateStars(0);
    ratingText.innerText = "Select your rating";

});
