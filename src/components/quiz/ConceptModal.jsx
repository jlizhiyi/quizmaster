import { X } from 'lucide-react';

export default function ConceptModal({ concept, onClose }) {
    if (!concept) return null; // Don't render if no concept is active

    return (
        // The semi-transparent background
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            {/* The modal content box */}
            <div className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-2xl relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
                    <X size={28} />
                </button>

                <h2 className="text-3xl font-bold text-blue-700 mb-4">{concept.term}</h2>
                <p className="text-gray-700 mb-4 text-base leading-relaxed">{concept.definition}</p>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                    <h3 className="font-bold text-gray-800 mb-1">Relevance to the Question</h3>
                    <p className="text-gray-600 text-sm">{concept.relevance}</p>
                </div>
            </div>
        </div>
    );
}