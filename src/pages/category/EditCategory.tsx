import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  updateCategory,
  type Category,
} from "@/store/category/categorySlice";
import FormField from "@/components/common/FormField";

function EditCategory() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const category = useAppSelector((state) =>
    state.categories.items.find(
      (category) => category.id === Number(id)
    )
  );

  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(
    category?.description || ""
  );
  const [status, setStatus] =
    useState<Category["status"]>(
      category?.status || "Active"
    );
  const [error, setError] = useState("");

  if (!category) {
    return <h2>Category not found</h2>;
  }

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

    const updatedCategory: Category = {
      id: category.id,
      name: name.trim(),
      description: description.trim(),
      status,
    };

    dispatch(updateCategory(updatedCategory));

    navigate("/categories");
  };

  return (
    <section className="add-edit-form">
      <h2>Edit Category</h2>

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
          <button type="submit">
            Update Category
          </button>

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

export default EditCategory;