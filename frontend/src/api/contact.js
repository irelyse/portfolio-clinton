export const WEB3FORMS_ACCESS_KEY = "3d6b40a5-80f3-4c98-9b79-9334552c321b";

export const sendContactMessage = async (formElementOrData) => {
  let formData;
  if (formElementOrData instanceof HTMLFormElement) {
    formData = new FormData(formElementOrData);
  } else if (formElementOrData instanceof FormData) {
    formData = formElementOrData;
  } else {
    formData = new FormData();
    Object.entries(formElementOrData).forEach(([key, val]) => {
      formData.append(key, val);
    });
  }

  if (!formData.has("access_key")) {
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  return data;
};
