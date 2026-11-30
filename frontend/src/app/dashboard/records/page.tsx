'use client';
import { t } from '@/lib/i18n/translate';


export default function RecordsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold gradient-primary">
            {t("Medical Records")}
          </h1>
          <p className="text-sm text-neutral-300 mt-1">{t("Manage patient medical records and history")}</p>
        </div>
        <button className="btn-primary px-4 py-2 text-sm">{t("+ Add Record")}</button>
      </div>

      <div className="card-elevated p-4">
        <h2 className="text-lg font-bold text-white mb-4">{t("Patient Records")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">📋</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{t("Total Records")}</p>
                <p className="text-xs text-neutral-400">{t("1,247 files")}</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 rounded-lg border border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">📊</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{t("Updated Today")}</p>
                <p className="text-xs text-neutral-400">{t("23 records")}</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 rounded-lg border border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">🔒</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{t("Secure Storage")}</p>
                <p className="text-xs text-neutral-400">{t("HIPAA Compliant")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
