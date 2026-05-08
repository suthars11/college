import React from 'react';
import { Activity, ThumbsUp, MessageCircle, Share2, Send, CalendarDays, ChevronRight } from 'lucide-react';

const ActivitiesProgress = ({
  activities,
  likedActivities,
  handleActivityLike,
  addNotification,
  progressData
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24 sm:mb-8">
      {/* Student Activity Feed */}
      <div className="order-2 lg:order-1 bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow h-full flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-lg flex items-center">
            <Activity className="w-5 h-5 mr-2 text-green-600" />
            Student Activity Feed
          </h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>

        <div className="space-y-4 flex-1 overflow-y-auto pr-2">
          {activities.map((activity) => (
            <div key={activity.id} className="group flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-all">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium group-hover:text-blue-600 transition-colors">{activity.student}</p>
                  <span className="text-xs text-gray-400">{activity.time}</span>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">{activity.achievement}</p>
                
                <div className="flex items-center space-x-4 mt-2">
                  <button onClick={() => handleActivityLike(activity.id)} className="flex items-center space-x-1 text-xs text-gray-500 hover:text-blue-600 transition-colors">
                    <ThumbsUp className={`w-4 h-4 ${likedActivities[activity.id] ? 'fill-current text-blue-600' : ''}`} />
                    <span>{activity.likes + (likedActivities[activity.id] ? 1 : 0)}</span>
                  </button>
                  <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-blue-600 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{activity.comments}</span>
                  </button>
                  <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-blue-600 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <input type="text" placeholder="Share an achievement..." className="flex-1 px-4 py-2 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyPress={(e) => { if (e.key === 'Enter' && e.target.value.trim()) { addNotification(`Achievement posted: "${e.target.value}"`, 'success'); e.target.value = ''; } }} />
            <button onClick={(e) => { const input = e.currentTarget.previousElementSibling; if (input.value.trim()) { addNotification(`Achievement posted: "${input.value}"`, 'success'); input.value = ''; } }}
              className="p-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Monthly Progress */}
      <div className="order-1 lg:order-2 bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-all h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <CalendarDays className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold">Monthly Progress</h3>
          </div>
          <span className="text-sm text-gray-500">Week 3 of 4</span>
        </div>
        
        <div className="space-y-5 flex-1">
          {progressData.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between items-center mb-1">
                <div>
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className="text-xs text-gray-500 ml-2">{item.completed}/{item.students} completed</span>
                </div>
                <span className="text-sm font-semibold">{item.progress}%</span>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${item.color} rounded-full relative overflow-hidden`} style={{ width: `${item.progress}%` }}>
                  <div className="absolute inset-0 bg-white bg-opacity-30 animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-center">
          <div><p className="text-xs text-gray-500">Total Classes</p><p className="font-bold">28</p></div>
          <div><p className="text-xs text-gray-500">Completed</p><p className="font-bold text-green-600">21</p></div>
          <div><p className="text-xs text-gray-500">Remaining</p><p className="font-bold text-orange-600">7</p></div>
        </div>
      </div>
    </div>
  );
};

export default ActivitiesProgress;