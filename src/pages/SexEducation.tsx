"use client"

import type React from "react"
import { useState } from "react"
import { Book, Shield, Heart, HelpCircle, Award, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

const SexEducation: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState("contraception")
  const [quizScore, setQuizScore] = useState(0)
  const [currentQuiz, setCurrentQuiz] = useState(0)

  const topics = [
    { id: "contraception", label: "Contraception & Family Planning", icon: Shield },
    { id: "sti", label: "STI Prevention & Testing", icon: Heart },
    { id: "consent", label: "Consent & Relationships", icon: Users },
    { id: "wellness", label: "Sexual Wellness", icon: Book },
  ]

  const quizQuestions = [
    {
      question: "What is the most effective form of contraception?",
      options: ["Birth control pill", "IUD", "Condoms", "Withdrawal method"],
      correct: 1,
      explanation: "IUDs are over 99% effective and can last 3-10 years depending on the type.",
    },
    {
      question: "How often should you get tested for STIs if sexually active?",
      options: ["Once a year", "Every 6 months", "Only if symptoms appear", "Every 3-6 months"],
      correct: 3,
      explanation: "Regular testing every 3-6 months is recommended for sexually active individuals.",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Sexual Health Education Hub</h1>
        <p className="text-purple-100">Medically verified, age-appropriate health education</p>
      </div>

      {/* Topic Navigation */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Educational Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {topics.map((topic) => (
            <Button
              key={topic.id}
              onClick={() => setSelectedTopic(topic.id)}
              variant={selectedTopic === topic.id ? "default" : "outline"}
              className="h-auto p-4 text-left flex flex-col items-start"
            >
              <topic.icon className="w-6 h-6 mb-2" />
              <h3 className="font-medium">{topic.label}</h3>
            </Button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            {selectedTopic === "contraception" && (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Contraception & Family Planning</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Hormonal Methods</h4>
                    <ul className="text-blue-700 text-sm space-y-1">
                      <li>• Birth Control Pills (91-99% effective)</li>
                      <li>• IUD (Hormonal) - 99% effective, 3-7 years</li>
                      <li>• Implant - 99% effective, 3 years</li>
                      <li>• Injection - 94-99% effective, 3 months</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Barrier Methods</h4>
                    <ul className="text-green-700 text-sm space-y-1">
                      <li>• Male Condoms - 85-98% effective</li>
                      <li>• Female Condoms - 79-95% effective</li>
                      <li>• Diaphragm - 88-94% effective</li>
                      <li>• Cervical Cap - 71-86% effective</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-medium text-purple-800 mb-2">Long-Acting Methods</h4>
                    <ul className="text-purple-700 text-sm space-y-1">
                      <li>• Copper IUD - 99% effective, 10 years</li>
                      <li>• Sterilization - 99% effective, permanent</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {selectedTopic === "sti" && (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">STI Prevention & Testing</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h4 className="font-medium text-red-800 mb-2">Common STIs</h4>
                    <ul className="text-red-700 text-sm space-y-1">
                      <li>• Chlamydia (most common bacterial STI)</li>
                      <li>• Gonorrhea</li>
                      <li>• HPV (Human Papillomavirus)</li>
                      <li>• Herpes (HSV-1 and HSV-2)</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Prevention Methods</h4>
                    <ul className="text-green-700 text-sm space-y-1">
                      <li>• Consistent and correct condom use</li>
                      <li>• Regular testing for you and your partner</li>
                      <li>• Vaccination (HPV, Hepatitis B)</li>
                      <li>• Open communication with partners</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Testing Schedule</h4>
                    <p className="text-blue-700 text-sm">
                      Get tested every 3-6 months if sexually active, or before new partners.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedTopic === "consent" && (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Consent & Healthy Relationships</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-medium text-purple-800 mb-2">What is Consent?</h4>
                    <p className="text-purple-700 text-sm mb-2">Consent is:</p>
                    <ul className="text-purple-700 text-sm space-y-1">
                      <li>• Freely given</li>
                      <li>• Reversible (can be withdrawn at any time)</li>
                      <li>• Informed (understanding what you're agreeing to)</li>
                      <li>• Enthusiastic</li>
                      <li>• Specific (consent to one thing doesn't mean consent to everything)</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Healthy Relationship Signs</h4>
                    <ul className="text-green-700 text-sm space-y-1">
                      <li>• Open and honest communication</li>
                      <li>• Mutual respect and trust</li>
                      <li>• Support for individual goals and interests</li>
                      <li>• Conflict resolution without violence or manipulation</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {selectedTopic === "wellness" && (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Sexual Wellness</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-pink-50 rounded-lg">
                    <h4 className="font-medium text-pink-800 mb-2">Physical Health</h4>
                    <ul className="text-pink-700 text-sm space-y-1">
                      <li>• Regular gynecological exams</li>
                      <li>• Pap smears every 3 years (21-65)</li>
                      <li>• Breast self-exams monthly</li>
                      <li>• Understanding your body and cycles</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Mental & Emotional Health</h4>
                    <ul className="text-blue-700 text-sm space-y-1">
                      <li>• Understanding sexual desire variations</li>
                      <li>• Addressing performance anxiety</li>
                      <li>• Communication with partners</li>
                      <li>• Seeking help when needed</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Interactive Quiz */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2 text-yellow-500" />
              Knowledge Quiz
            </h3>

            {currentQuiz < quizQuestions.length ? (
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-800 mb-3">{quizQuestions[currentQuiz].question}</h4>
                  <div className="space-y-2">
                    {quizQuestions[currentQuiz].options.map((option, index) => (
                      <Button
                        key={index}
                        onClick={() => {
                          if (index === quizQuestions[currentQuiz].correct) {
                            setQuizScore(quizScore + 1)
                          }
                          setCurrentQuiz(currentQuiz + 1)
                        }}
                        variant="outline"
                        className="w-full justify-start h-auto p-3"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Award className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <h4 className="font-semibold text-green-800">Quiz Complete!</h4>
                <p className="text-green-700 text-sm">
                  You scored {quizScore} out of {quizQuestions.length}
                </p>
                <Button
                  onClick={() => {
                    setCurrentQuiz(0)
                    setQuizScore(0)
                  }}
                  className="mt-3 w-full"
                >
                  Retake Quiz
                </Button>
              </div>
            )}
          </div>

          {/* Myth Busting */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <HelpCircle className="w-5 h-5 mr-2 text-blue-500" />
              Myth vs. Fact
            </h3>

            <div className="space-y-4">
              <div className="p-4 bg-red-50 border-l-4 border-red-500">
                <h4 className="font-medium text-red-800 text-sm mb-1">MYTH</h4>
                <p className="text-red-700 text-sm">"You can't get pregnant during your period"</p>
              </div>

              <div className="p-4 bg-green-50 border-l-4 border-green-500">
                <h4 className="font-medium text-green-800 text-sm mb-1">FACT</h4>
                <p className="text-green-700 text-sm">
                  While less likely, pregnancy can occur during menstruation, especially with irregular cycles.
                </p>
              </div>
            </div>
          </div>

          {/* Resources */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Additional Resources</h3>
            <div className="space-y-3">
              <a
                href="#"
                className="block p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors"
              >
                <h4 className="font-medium text-gray-800 text-sm">Planned Parenthood</h4>
                <p className="text-gray-600 text-xs">Comprehensive sexual health resources</p>
              </a>
              <a
                href="#"
                className="block p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors"
              >
                <h4 className="font-medium text-gray-800 text-sm">CDC Sexual Health</h4>
                <p className="text-gray-600 text-xs">Government health information</p>
              </a>
              <a
                href="#"
                className="block p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors"
              >
                <h4 className="font-medium text-gray-800 text-sm">ACOG Resources</h4>
                <p className="text-gray-600 text-xs">American College of Obstetricians</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SexEducation
