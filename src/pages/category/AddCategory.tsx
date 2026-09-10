import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/hooks/redux";
import { addCategory, type Category } from "@/store/category/categorySlice";
import FormField from "@/components/common/FormField";

function AddCategory() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] =
    useState<Category["status"]>("Active");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }

    if (!description.trim()) {
      setError("Description is required.");
      return;
    }

    setError("");

    const category: Category = {
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
      status,
    };

    dispatch(addCategory(category));

    navigate("/categories");
  };

  return (
    <section className="add-edit-form">
      <h2>Add Category</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <FormField label="Category Name">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </FormField>

        <FormField label="Description">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </FormField>

        <FormField label="Status">
          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as Category["status"])
            }
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </FormField>

        {error && (
          <p className="form-error">
            {error}
          </p>
        )}

        <div className="form-buttons">
          <button type="submit">Add Category</button>

          <button
            type="button"
            onClick={() => navigate("/categories")}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddCategory;