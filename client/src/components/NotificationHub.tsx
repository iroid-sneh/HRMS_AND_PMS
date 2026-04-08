import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  Calendar,
  Gift,
  AlertTriangle,
  CheckCircle2,
  X } from
'lucide-react';
import { Notification } from '../types';
interface NotificationHubProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  onMarkAllRead: () => void;
}
export function NotificationHub({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead
}: NotificationHubProps) {
  const getIcon = (type: string, urgency: string) => {
    if (urgency === 'high')
    return <AlertTriangle className="w-5 h-5 text-red-500" />;
    switch (type) {
      case 'birthday':
        return <Gift className="w-5 h-5 text-purple-500" />;
      case 'anniversary':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'leave':
        return <Calendar className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    if (diff < 86400000) {
      // Less than 24 hours
      const hours = Math.floor(diff / 3600000);
      if (hours === 0) return 'Just now';
      return `${hours}h ago`;
    }
    return date.toLocaleDateString();
  };
  return (
    <AnimatePresence>
      {isOpen &&
      <>
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-40"
          onClick={onClose} />
        
          <motion.div
          initial={{
            opacity: 0,
            y: 10,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          exit={{
            opacity: 0,
            y: 10,
            scale: 0.95
          }}
          transition={{
            duration: 0.2
          }}
          className="absolute right-0 mt-3 w-80 sm:w-96 apple-card z-50 border border-gray-100">
          
            <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-white/50 backdrop-blur-md">
              <h3 className="font-semibold text-primary">Notifications</h3>
              <div className="flex gap-2">
                <button
                onClick={onMarkAllRead}
                className="text-xs text-secondary hover:text-primary font-medium transition-colors">
                
                  Mark all read
                </button>
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto hide-scrollbar">
              {notifications.length === 0 ?
            <div className="p-8 text-center text-text-muted text-sm">
                  No new notifications
                </div> :

            <div className="flex flex-col">
                  {notifications.map((notif) =>
              <div
                key={notif.id}
                className={`p-4 border-b border-gray-50 flex gap-4 hover:bg-gray-50 transition-colors cursor-pointer ${!notif.read ? 'bg-alice/30' : ''}`}>
                
                      <div
                  className={`mt-1 p-2 rounded-full h-fit ${notif.urgency === 'high' ? 'bg-red-50' : 'bg-white shadow-sm'}`}>
                  
                        {getIcon(notif.type, notif.urgency)}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4
                      className={`text-sm font-medium ${!notif.read ? 'text-primary' : 'text-gray-700'}`}>
                      
                            {notif.title}
                          </h4>
                          <span className="text-[11px] text-text-light whitespace-nowrap ml-2">
                            {formatTime(notif.date)}
                          </span>
                        </div>
                        <p className="text-sm text-text-muted leading-snug">
                          {notif.message}
                        </p>
                      </div>
                      {!notif.read &&
                <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                }
                    </div>
              )}
                </div>
            }
            </div>

            <div className="p-3 text-center border-t border-gray-50 bg-gray-50/50">
              <button className="text-sm font-medium text-primary hover:text-secondary transition-colors">
                View All
              </button>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}