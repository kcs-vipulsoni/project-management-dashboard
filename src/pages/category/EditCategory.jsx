import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import {
  updateCategory,
} from "../../context/category/categorySlice";

function EditCategory() {
  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const category = useSelector((state) =>
    state.categories.find(
      (category) => category.id === Number(id)
    )
  );

  const [name, setName] = useState(
    category?.name || ""
  );

  const [description, setDescription] =
    useState(category?.description || "");

  const [status, setStatus] = useState(
    category?.status || "Active"
  );

  if (!category) {
    return <h2>Category not found</h2>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedCategory = {
      id: category.id,
      name: name,
      description: description,
      status: status,
    };

    dispatch(
      updateCategory(updatedCategory)
    );

    navigate("/categories");
  };

  return (
    <section className="addEditForm">
      <h2>Edit Category</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label>Category Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                    setName(e.target.value)
                    }
                    required
                />
            </div>
            <div>
                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) =>
                    setDescription(e.target.value)
                    }
                    required
                />
            </div>
            <div>
                <label>Status</label>
                <select
                    value={status}
                    onChange={(e) =>
                    setStatus(e.target.value)
                    }
                >
                    <option value="Active">
                    Active
                    </option>

                    <option value="Inactive">
                    Inactive
                    </option>
                </select>
            </div>
            <div className="form-buttons">
                <button type="submit">
                    Update Category
                </button>
                <button
                type="button"
                onClick={() =>
                    navigate("/categories")
                }
                >
                Cancel
                </button>
            </div>
        </form>
    </section>
  );
}

export default EditCategory;