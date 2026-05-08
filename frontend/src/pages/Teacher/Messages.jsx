import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Paperclip,
  Smile,
  Search,
  MoreVertical,
  Phone,
  Video,
  Info,
  CheckCheck,
  Clock
} from 'lucide-react';
import Card from '../../components/teacher/Card';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [messageText, setMessageText] = useState('');

  const chats = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Student, Grade 10-A',
      avatar: 'https://via.placeholder.com/40',
      lastMessage: 'Thank you for the feedback!',
      time: '10:30 AM',
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: 'Mr. Robert Wilson',
      role: 'Parent',
      avatar: 'https://via.placeholder.com/40',
      lastMessage: 'When is the parent meeting?',
      time: 'Yesterday',
      unread: 0,
      online: false
    },
    {
      id: 3,
      name: 'Emily Davis',
      role: 'Student, Grade 11-B',
      avatar: 'https://via.placeholder.com/40',
      lastMessage: 'I have a question about the assignment',
      time: 'Yesterday',
      unread: 1,
      online: true
    },
    {
      id: 4,
      name: 'Dr. Michael Brown',
      role: 'Principal',
      avatar: 'https://via.placeholder.com/40',
      lastMessage: 'Please submit the report by Friday',
      time: '2 days ago',
      unread: 0,
      online: false
    }
  ];

  const messages = [
    {
      id: 1,
      sender: 'them',
      text: 'Hello Mr. Smith, I had a question about the homework.',
      time: '10:15 AM',
      status: 'read'
    },
    {
      id: 2,
      sender: 'me',
      text: 'Hi Sarah, sure! What would you like to know?',
      time: '10:20 AM',
      status: 'read'
    },
    {
      id: 3,
      sender: 'them',
      text: 'I\'m having trouble with problem number 5 on page 42.',
      time: '10:22 AM',
      status: 'read'
    },
    {
      id: 4,
      sender: 'me',
      text: 'Let me explain. For that problem, you need to use the quadratic formula. Remember that the equation is in the form ax² + bx + c = 0.',
      time: '10:25 AM',
      status: 'read'
    },
    {
      id: 5,
      sender: 'them',
      text: 'Oh, I see! So I need to identify a, b, and c first?',
      time: '10:27 AM',
      status: 'delivered'
    },
    {
      id: 6,
      sender: 'me',
      text: 'Exactly! Then plug them into the formula: x = [-b ± √(b² - 4ac)] / 2a',
      time: '10:30 AM',
      status: 'sent'
    }
  ];

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Chat List */}
        <Card className="lg:col-span-1 flex flex-col h-full">
          <div className="border-b border-gray-200 p-4">
            <h2 className="text-xl font-semibold text-gray-900">Messages</h2>
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={`w-full p-4 flex items-start space-x-3 hover:bg-gray-50 
                  transition-colors ${
                    selectedChat === chat.id 
                      ? 'bg-blue-50' 
                      : ''
                  }`}
              >
                <div className="relative">
                  <img
                    src={chat.avatar}
                    alt={chat.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white bg-green-500"></span>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="truncate font-semibold text-gray-900">
                      {chat.name}
                    </h3>
                    <span className="text-xs text-gray-500">{chat.time}</span>
                  </div>
                  <p className="truncate text-sm text-gray-500">
                    {chat.role}
                  </p>
                  <p className="mt-1 truncate text-sm text-gray-600">
                    {chat.lastMessage}
                  </p>
                </div>
                
                {chat.unread > 0 && (
                  <span className="px-2 py-1 bg-blue-500 text-white text-xs 
                    rounded-full min-w-[20px] text-center">
                    {chat.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2 flex flex-col h-full">
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-4 
            flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={chats.find(c => c.id === selectedChat)?.avatar}
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-gray-900">
                  {chats.find(c => c.id === selectedChat)?.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {chats.find(c => c.id === selectedChat)?.role}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="rounded-full p-2 hover:bg-gray-100 
                rounded-full transition-colors">
                <Phone className="w-5 h-5" />
              </button>
              <button className="rounded-full p-2 hover:bg-gray-100 
                rounded-full transition-colors">
                <Video className="w-5 h-5" />
              </button>
              <button className="rounded-full p-2 hover:bg-gray-100 
                rounded-full transition-colors">
                <Info className="w-5 h-5" />
              </button>
              <button className="rounded-full p-2 hover:bg-gray-100 
                rounded-full transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl p-3 ${
                    message.sender === 'me'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <div className={`flex items-center justify-end space-x-1 mt-1 text-xs 
                    ${message.sender === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>
                    <span>{message.time}</span>
                    {message.sender === 'me' && (
                      message.status === 'read' ? (
                        <CheckCheck className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center space-x-2">
              <button className="rounded-full p-2 hover:bg-gray-100 
                rounded-full transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <button className="rounded-full p-2 hover:bg-gray-100 
                rounded-full transition-colors">
                <Smile className="w-5 h-5" />
              </button>
              
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              
              <button className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 
                text-white rounded-lg hover:shadow-lg transform hover:scale-105 
                transition-all duration-200">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Messages;
