
import React from 'react';

const FormStep2: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="space-y-3">
        <label className="text-[14px] font-bold text-gray-800 uppercase">ID FRONT <span className="text-red-500">*</span></label>
        <div className="flex items-center gap-3">
          <input type="file" id="id-front" className="hidden" />
          <label htmlFor="id-front" className="px-4 py-1 bg-[#efefef] border border-gray-300 rounded text-[13px] cursor-pointer hover:bg-gray-200">Choose File</label>
          <span className="text-[13px] text-gray-500">No file chosen</span>
        </div>
        <p className="text-[12px] text-gray-500 leading-tight">Instruction: Upload a clear image of the front and back of a valid ID (e.g., Driver’s License, Passport).</p>
      </div>

      <div className="space-y-3">
        <label className="text-[14px] font-bold text-gray-800 uppercase">ID BACK <span className="text-red-500">*</span></label>
        <div className="flex items-center gap-3">
          <input type="file" id="id-back" className="hidden" />
          <label htmlFor="id-back" className="px-4 py-1 bg-[#efefef] border border-gray-300 rounded text-[13px] cursor-pointer hover:bg-gray-200">Choose File</label>
          <span className="text-[13px] text-gray-500">No file chosen</span>
        </div>
        <p className="text-[12px] text-gray-500 leading-tight">Instruction: Upload a clear image of the front and back of a valid ID (e.g., Driver’s License, Passport).</p>
      </div>

      <div className="space-y-3">
        <label className="text-[14px] font-bold text-gray-800 uppercase tracking-tight">UPLOAD RESUME</label>
        <div className="flex items-center gap-3">
          <input type="file" id="resume-upload" className="hidden" />
          <label htmlFor="resume-upload" className="px-4 py-1 bg-[#efefef] border border-gray-300 rounded text-[13px] cursor-pointer hover:bg-gray-200">Choose File</label>
          <span className="text-[13px] text-gray-500">No file chosen</span>
        </div>
        <p className="text-[12px] text-gray-500">pdf, docx</p>
      </div>
    </div>
  );
};

export default FormStep2;
