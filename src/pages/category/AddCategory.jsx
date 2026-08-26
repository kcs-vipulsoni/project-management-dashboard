import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { addCategory } from "../../context/category/categorySlice";

function AddCategory() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] =
    useState("");
  const [status, setStatus] = useState("Active");

  const handleSubmit = (e) => {
    e.preventDefault();

    const category = {
      id: Date.now(),
      name: name,
      description: description,
      status: status,
    };

    dispatch(addCategory(category));

    navigate("/categories");
  };

  return (
    <section class="addEditForm">
        <h2>Add Category</h2>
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
                    Add Category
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

export default AddCategory;