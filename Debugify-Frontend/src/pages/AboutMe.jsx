import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaEnvelope } from "react-icons/fa";

const AboutMe = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Image Section */}
            <div className="lg:w-1/3 p-8 flex justify-center items-center">
              <div className="relative group">
                <div className="w-64 h-64 rounded-full overflow-hidden shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-3 group-hover:shadow-3xl">
                  <img 
                    src="/mysellf.jpg" 
                    alt="Ritwik Ranjan Pathak" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                {/* 3D Effect Overlay */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {/* Glow Effect */}
                <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-primary-400/30 to-secondary-400/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              </div>
            </div>
            
            {/* Content Section */}
            <div className="lg:w-2/3 p-8 lg:p-12">
              <div className="space-y-6">
                <div>
                  <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    About Me
                  </h2>
                  <h5 className="text-xl text-primary-600 dark:text-primary-400 font-medium mb-6">
                    <span className="text-gray-700 dark:text-gray-300">Designed</span> & <span className="text-gray-700 dark:text-gray-300">Developed</span> by Ritwik Ranjan Pathak
                  </h5>
                </div>
                
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    I am Ritwik,currently working as an Software Developer Engineer 1. Have completed Bachelors of Technology(BTECH) from National Institute of Technology Jamshedpur.
                  </p>
                  <p>
                    I have Used  React, Javascript, TailwindCss in Frontend and for Backed used Springboot and Java. For Database
                    used Postgress SQL and MongoDb. Used Chatgpt and Claude to construct the frontend.
                  </p>
                  <p>
                    I love developing  applications which can be used by masses and which is scalable and easily adaptable.
                    I enjoy coding and development.
                  </p>
                  <div className="text-center mt-8">
                    <p className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                      HOPE YOU ENJOYED THIS APPLICATION!
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <a 
                    href="mailto:ritwikranjan26@gmail.com" 
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-200"
                  >
                    <FaEnvelope className="w-4 h-4 mr-2" />
                    Contact Me
                  </a>
                  
                  <Link 
                    to="/" 
                    className="inline-flex items-center justify-center px-6 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium rounded-lg transition-colors duration-200"
                  >
                    <FaArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
