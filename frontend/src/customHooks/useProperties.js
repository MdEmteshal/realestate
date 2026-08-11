// customHooks/useProperties.js
// Property state + actions in one place. Makes it easy to use in pages.

import { useSelector, useDispatch } from "react-redux";
import {
  fetchProperties,
  fetchMyProperties,
  fetchAssigned,
  addProperty,
  toggleSold,
  deleteProperty,
} from "../redux/propertySlice";

export default function useProperties() {
  const dispatch = useDispatch();
  const { list, mine, assigned, loading, error } = useSelector(
    (state) => state.property
  );

  return {
    list, // the buyer's list
    mine, // the broker's list
    assigned, // the buyer's deals (sold to them)
    loading,
    error,
    loadAll: () => dispatch(fetchProperties()),
    loadMine: () => dispatch(fetchMyProperties()),
    loadAssigned: () => dispatch(fetchAssigned()),
    create: (form) => dispatch(addProperty(form)),
    // buyerId optional: assign a buyer when locking, none when unlocking
    toggleSold: (id, buyerId) => dispatch(toggleSold({ id, buyerId })),
    remove: (id) => dispatch(deleteProperty(id)),
  };
}
