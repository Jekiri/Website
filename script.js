document.addEventListener("DOMContentLoaded", function () {
	const navToggleButtons = document.querySelectorAll(".nav-toggle");
	const navLists = document.querySelectorAll(".nav-links");

	navToggleButtons.forEach(function (btn, index) {
		btn.addEventListener("click", function () {
			btn.classList.toggle("open");
			const list = navLists[index];
			if (list) {
				list.classList.toggle("open");
			}
		});
	});

	const yearSpan = document.getElementById("year");
	const yearContactSpan = document.getElementById("year-contact");
	const currentYear = new Date().getFullYear().toString();

	if (yearSpan) {
		yearSpan.textContent = currentYear;
	}
	if (yearContactSpan) {
		yearContactSpan.textContent = currentYear;
	}

	const contactForm = document.getElementById("contact-form");
	if (contactForm) {
		const statusElement = document.getElementById("form-status");
		const submitButton = contactForm.querySelector("button[type='submit']");

		contactForm.addEventListener("submit", function (event) {
			event.preventDefault();

			if (statusElement) {
				statusElement.textContent = "Sending your message...";
				statusElement.classList.remove("success");
				statusElement.classList.remove("error");
			}

			if (submitButton) {
				submitButton.disabled = true;
				submitButton.textContent = "Sending...";
			}

			const botCheck = contactForm.querySelector("input[name='botcheck']");
			if (botCheck && botCheck.checked) {
				if (statusElement) {
					statusElement.textContent = "";
				}
				if (submitButton) {
					submitButton.disabled = false;
					submitButton.textContent = "Send inquiry";
				}
				return;
			}

			const formData = new FormData(contactForm);

			fetch("https://api.web3forms.com/submit", {
				method: "POST",
				body: formData
			})
				.then(function (response) {
					return response.json();
				})
				.then(function (data) {
					if (data && data.success) {
						if (statusElement) {
							statusElement.textContent = "Message sent! We’ll get back to you shortly.";
							statusElement.classList.add("success");
							statusElement.classList.remove("error");
						}
						contactForm.reset();
					} else {
						if (statusElement) {
							statusElement.textContent = "Something went wrong. Please try again in a moment.";
							statusElement.classList.add("error");
							statusElement.classList.remove("success");
						}
					}
				})
				.catch(function () {
					if (statusElement) {
						statusElement.textContent = "Network error. Please check your connection and try again.";
						statusElement.classList.add("error");
						statusElement.classList.remove("success");
					}
				})
				.finally(function () {
					if (submitButton) {
						submitButton.disabled = false;
						submitButton.textContent = "Send inquiry";
					}
				});
		});
	}
});
