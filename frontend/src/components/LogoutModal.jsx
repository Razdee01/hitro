export default function LogoutModal({ onCancel, onConfirm }) {
  return (
    // Full screen backdrop
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      {/* Modal box */}
      <div className="bg-white rounded-2xl shadow-2xl w-80 p-7">
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Leaving already?
        </h3>

        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          You can log back in anytime to continue your meetings with Hintro.
        </p>

        {/* Buttons */}
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="btn btn-outline btn-sm rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="btn btn-neutral btn-sm rounded-lg"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
