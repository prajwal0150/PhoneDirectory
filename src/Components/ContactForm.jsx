import { useState } from "react";
import API from "../service/api";
import { validateForm } from "../utils/validation";

export default function ContactForm({
  user,
  refresh,
  onClose,
}) {
  const [firstName, setFirstName] = useState(user?.FirstName || "");
  const [lastName, setLastName] = useState( user?.LastName || "");
  const [email, setEmail] = useState(user?.Email || "");
  const [company, setCompany] = useState(user?.Company || "");
  const [address, setAddress] = useState(user?.Address || "");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      FirstName: firstName,
      LastName: lastName,
      Email: email,
      Company: company,
      Address: address,
    };

    const validationError = validateForm(formData);

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      if (user) {
        await API.put(
          `/Users/${user.id}`,
          formData
        );
      } else {
        await API.post(
          "/Users",
          formData
        );
      }

      refresh();
      onClose();

    } catch (err) {
      setError("Failed to save contact");
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold">
            {user ? "Edit Contact" : "Add Contact"}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 text-xl"
          >
            ✕
          </button>
        </div>

        {error && (
          <p className="text-red-500 mb-3">
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) =>
              setFirstName(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) =>
              setLastName(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e) =>
              setCompany(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg"
            >
              {user ? "Update" : "Save"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-500 text-white py-3 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}