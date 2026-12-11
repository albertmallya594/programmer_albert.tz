import { useState, useEffect } from 'react';
import { Eye, Trash2, Mail, MailOpen } from 'lucide-react';
import { supabase, Message } from '../../lib/supabase';

export default function MessagesTab() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    const { data } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) setMessages(data);
  };

  const markAsRead = async (messageId: string, isRead: boolean) => {
    const { error } = await supabase
      .from('messages')
      .update({ is_read: isRead })
      .eq('id', messageId);

    if (!error) {
      loadMessages();
      if (selectedMessage?.id === messageId) {
        setSelectedMessage({ ...selectedMessage, is_read: isRead });
      }
    }
  };

  const deleteMessage = async (messageId: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    const { error } = await supabase.from('messages').delete().eq('id', messageId);

    if (!error) {
      loadMessages();
      setSelectedMessage(null);
    }
  };

  const handleViewMessage = async (message: Message) => {
    setSelectedMessage(message);
    if (!message.is_read) {
      await markAsRead(message.id, true);
    }
  };

  const filteredMessages = messages.filter((msg) => {
    if (filter === 'unread') return !msg.is_read;
    if (filter === 'read') return msg.is_read;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Messages</h1>
          <p className="text-[#C9D1D9]/70">Manage customer inquiries</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'all'
                ? 'bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117]'
                : 'bg-[#161B22] border border-[#30363D] text-[#C9D1D9]'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'unread'
                ? 'bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117]'
                : 'bg-[#161B22] border border-[#30363D] text-[#C9D1D9]'
            }`}
          >
            Unread
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'read'
                ? 'bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117]'
                : 'bg-[#161B22] border border-[#30363D] text-[#C9D1D9]'
            }`}
          >
            Read
          </button>
        </div>
      </div>

      <div className="bg-[#161B22] border border-[#30363D] rounded-xl overflow-hidden">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-12">
            <Mail className="w-12 h-12 text-[#C9D1D9]/30 mx-auto mb-4" />
            <p className="text-[#C9D1D9]/70">No messages found</p>
          </div>
        ) : (
          <div className="divide-y divide-[#30363D]">
            {filteredMessages.map((message) => (
              <div
                key={message.id}
                className={`p-4 hover:bg-[#0D1117] transition-colors cursor-pointer ${
                  !message.is_read ? 'bg-[#00FF88]/5' : ''
                }`}
                onClick={() => handleViewMessage(message)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className={`w-10 h-10 rounded-lg ${
                        message.is_read ? 'bg-[#0D1117]' : 'bg-[#00FF88]/20'
                      } flex items-center justify-center`}
                    >
                      {message.is_read ? (
                        <MailOpen className="w-5 h-5 text-[#C9D1D9]" />
                      ) : (
                        <Mail className="w-5 h-5 text-[#00FF88]" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`font-medium ${message.is_read ? 'text-[#C9D1D9]' : 'text-white'}`}>
                          {message.name}
                        </span>
                        {!message.is_read && (
                          <span className="px-2 py-0.5 bg-[#00FF88]/20 text-[#00FF88] text-xs rounded-full">
                            New
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-[#C9D1D9]/70 mb-1">{message.email}</div>
                      <div className={`text-sm ${message.is_read ? 'text-[#C9D1D9]/70' : 'text-white'} mb-1`}>
                        {message.subject}
                      </div>
                      <div className="text-sm text-[#C9D1D9]/50 truncate">{message.message}</div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="text-xs text-[#C9D1D9]/50">
                      {new Date(message.created_at).toLocaleDateString()}
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          markAsRead(message.id, !message.is_read);
                        }}
                        className="p-1.5 rounded-lg bg-[#0D1117] hover:bg-[#00FF88]/20 transition-all"
                      >
                        {message.is_read ? (
                          <Mail className="w-4 h-4 text-[#C9D1D9]" />
                        ) : (
                          <MailOpen className="w-4 h-4 text-[#00FF88]" />
                        )}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteMessage(message.id);
                        }}
                        className="p-1.5 rounded-lg bg-[#FF4B4B]/10 hover:bg-[#FF4B4B] transition-all"
                      >
                        <Trash2 className="w-4 h-4 text-[#FF4B4B]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl max-w-2xl w-full p-6 slide-in max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">{selectedMessage.subject}</h3>
                <p className="text-[#C9D1D9]/70 text-sm">
                  {new Date(selectedMessage.created_at).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedMessage(null)}
                className="p-2 rounded-lg hover:bg-[#30363D] transition-colors text-[#C9D1D9]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-[#0D1117] border border-[#30363D] rounded-lg">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00FF88] to-[#00C2FF] flex items-center justify-center text-[#0D1117] font-bold text-lg">
                  {selectedMessage.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="font-medium text-white">{selectedMessage.name}</div>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="text-sm text-[#00C2FF] hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>
              </div>

              <div className="p-4 bg-[#0D1117] border border-[#30363D] rounded-lg">
                <div className="text-[#C9D1D9] whitespace-pre-wrap leading-relaxed">
                  {selectedMessage.message}
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117] rounded-lg font-semibold text-center hover:scale-105 transition-all"
                >
                  Reply via Email
                </a>
                <button
                  onClick={() => deleteMessage(selectedMessage.id)}
                  className="px-4 py-2 bg-[#FF4B4B]/10 border border-[#FF4B4B] text-[#FF4B4B] rounded-lg hover:bg-[#FF4B4B] hover:text-white transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
