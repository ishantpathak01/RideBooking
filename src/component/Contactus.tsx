import React, { useState } from "react";

const ContactUs: React.FC = () => {
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    const form = e.currentTarget; // safer than e.target
    const formData = new FormData(form);

    formData.append(
      "access_key",
      "1e7f3059-0404-4175-a151-94f72c512849"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const result: { success: boolean } =
        await response.json();

      if (result.success) {
        setSubmitted(true);
        form.reset();
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    }
  };

  return (
    <section className="min-h-screen bg-green-300 py-24 px-6">
      <div className="max-w-2xl mx-auto bg-lime-500 rounded-xl shadow-2xl shadow-black p-8">
        <h2 className="text-4xl font-bold text-center text-green-900 mb-6 font-serif">
          Contact Us
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 border rounded-lg"
          />

         <textarea
  name="message"
  placeholder="Your Message"
  rows={5}
  required
  className="w-full p-3 border rounded-lg"
/>

          <button
            type="submit"
            className="w-full bg-green-800 text-white py-3 rounded-lg hover:bg-green-600 font-serif"
          >
            Send Message
          </button>
        </form>

        {submitted && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-[300px] text-center shadow-lg">
              <h3 className="text-xl font-bold text-green-600 mb-2">
                ✅ Message Sent!
              </h3>
              <p className="text-gray-600 mb-4">
                Thank you! We will respond soon.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-green-700 text-white px-6 py-2 rounded-lg"
              >
                OK
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactUs;