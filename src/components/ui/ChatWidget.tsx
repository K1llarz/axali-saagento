import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send } from "lucide-react";
import { useTranslation } from "react-i18next";

export function ChatWidget() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      // Logic to send message would go here
      setMessage("");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-80 sm:w-96 bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden flex flex-col"
          >
            <div className="bg-primary p-4 flex items-center justify-between text-white">
              <div>
                <h3 className="font-bold">{t("chat.support")}</h3>
                <p className="text-xs text-neutral-300">{t("chat.online")}</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="h-64 p-4 flex flex-col gap-3 overflow-y-auto bg-neutral-50 dark:bg-neutral-950 text-sm">
              <div className="bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 self-start p-3 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] text-neutral-700 dark:text-neutral-200">
                {t("chat.welcome")}
              </div>
            </div>
            
            <div className="p-4 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("chat.placeholder")}
                  className="flex-1 px-4 py-2 bg-neutral-100 dark:bg-neutral-800 border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-400"
                />
                <button 
                  type="submit"
                  disabled={!message.trim()}
                  className="p-2 bg-accent text-white rounded-xl hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center shadow-xl hover:bg-accent/90 transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>
    </div>
  );
}
