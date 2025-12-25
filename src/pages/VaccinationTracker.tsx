"use client"

import type React from "react"
import { useState } from "react"
import { Shield, Calendar, Baby, Upload, CheckCircle, AlertCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const VaccinationTracker: React.FC = () => {
  const [selectedChild, setSelectedChild] = useState("emma")
  const [showUploadModal, setShowUploadModal] = useState(false)

  const children = [
    { id: "emma", name: "Emma", age: "18 months", dob: "August 15, 2022" },
    { id: "lucas", name: "Lucas", age: "4 years", dob: "March 10, 2019" },
  ]

  const vaccineSchedule = [
    {
      vaccine: "DTaP (Diphtheria, Tetanus, Pertussis)",
      ageRecommended: "2 months",
      status: "completed",
      dateGiven: "2022-10-15",
      nextDue: null,
    },
    {
      vaccine: "IPV (Polio)",
      ageRecommended: "2 months",
      status: "completed",
      dateGiven: "2022-10-15",
      nextDue: null,
    },
    {
      vaccine: "Hib (Haemophilus influenzae type b)",
      ageRecommended: "2 months",
      status: "completed",
      dateGiven: "2022-10-15",
      nextDue: null,
    },
    {
      vaccine: "PCV13 (Pneumococcal)",
      ageRecommended: "2 months",
      status: "completed",
      dateGiven: "2022-10-15",
      nextDue: null,
    },
    {
      vaccine: "MMR (Measles, Mumps, Rubella)",
      ageRecommended: "12-15 months",
      status: "completed",
      dateGiven: "2023-08-20",
      nextDue: "2027-08-20",
    },
    {
      vaccine: "Varicella (Chickenpox)",
      ageRecommended: "12-15 months",
      status: "completed",
      dateGiven: "2023-08-20",
      nextDue: "2027-08-20",
    },
    {
      vaccine: "DTaP (4th dose)",
      ageRecommended: "15-18 months",
      status: "due",
      dateGiven: null,
      nextDue: "2024-02-15",
    },
    {
      vaccine: "Hepatitis A",
      ageRecommended: "12-23 months",
      status: "overdue",
      dateGiven: null,
      nextDue: "2024-01-15",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "due":
        return <Clock className="w-5 h-5 text-yellow-500" />
      case "overdue":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-50 border-green-200 text-green-800"
      case "due":
        return "bg-yellow-50 border-yellow-200 text-yellow-800"
      case "overdue":
        return "bg-red-50 border-red-200 text-red-800"
      default:
        return "bg-gray-50 border-gray-200 text-gray-800"
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Vaccination Tracker</h1>
        <p className="text-blue-100">Keep your family's immunizations up to date</p>
      </div>

      {/* Child Selection */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Select Child</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {children.map((child) => (
            <Button
              key={child.id}
              onClick={() => setSelectedChild(child.id)}
              variant={selectedChild === child.id ? "default" : "outline"}
              className="h-auto p-4 text-left"
            >
              <div className="flex items-center space-x-3 w-full">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    selectedChild === child.id ? "bg-blue-600" : "bg-gray-200"
                  }`}
                >
                  <Baby className={`w-6 h-6 ${selectedChild === child.id ? "text-white" : "text-gray-500"}`} />
                </div>
                <div>
                  <h3 className={`font-medium ${selectedChild === child.id ? "text-white" : "text-gray-800"}`}>
                    {child.name}
                  </h3>
                  <p className={`text-sm ${selectedChild === child.id ? "text-blue-100" : "text-gray-500"}`}>
                    {child.age}
                  </p>
                </div>
              </div>
            </Button>
          ))}

          <Button
            variant="outline"
            className="h-auto p-4 text-center flex flex-col items-center justify-center bg-transparent"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-2">
              <Baby className="w-6 h-6 text-gray-400" />
            </div>
            <span className="text-gray-600 font-medium">Add Child</span>
          </Button>
        </div>
      </div>

      {/* Vaccination Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <span className="text-2xl font-bold text-gray-800">6</span>
          </div>
          <h3 className="font-semibold text-gray-800">Up to Date</h3>
          <p className="text-gray-500 text-sm">Completed vaccines</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 text-yellow-500" />
            <span className="text-2xl font-bold text-gray-800">1</span>
          </div>
          <h3 className="font-semibold text-gray-800">Due Soon</h3>
          <p className="text-gray-500 text-sm">Within 30 days</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
            <span className="text-2xl font-bold text-gray-800">1</span>
          </div>
          <h3 className="font-semibold text-gray-800">Overdue</h3>
          <p className="text-gray-500 text-sm">Needs attention</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <Shield className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-gray-800">75%</span>
          </div>
          <h3 className="font-semibold text-gray-800">Completion</h3>
          <p className="text-gray-500 text-sm">Age-appropriate vaccines</p>
        </div>
      </div>

      {/* Vaccination Schedule */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Vaccination Schedule - {children.find((c) => c.id === selectedChild)?.name}
          </h2>
          <Button onClick={() => setShowUploadModal(true)} size="sm">
            <Upload className="w-4 h-4 mr-2" />
            <span>Upload Record</span>
          </Button>
        </div>

        <div className="space-y-4">
          {vaccineSchedule.map((vaccine, index) => (
            <div key={index} className={`p-4 rounded-lg border-2 ${getStatusColor(vaccine.status)}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-start space-x-4">
                  {getStatusIcon(vaccine.status)}
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800">{vaccine.vaccine}</h3>
                    <p className="text-sm text-gray-600">Recommended age: {vaccine.ageRecommended}</p>
                    {vaccine.dateGiven && (
                      <p className="text-xs text-gray-500 mt-1">
                        Given: {new Date(vaccine.dateGiven).toLocaleDateString()}
                      </p>
                    )}
                    {vaccine.nextDue && vaccine.status === "completed" && (
                      <p className="text-xs text-gray-500 mt-1">
                        Next due: {new Date(vaccine.nextDue).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex space-x-2">
                  {vaccine.status !== "completed" && (
                    <Button variant="default" size="sm">
                      Mark Complete
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Reminders */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
          <Calendar className="w-6 h-6 mr-2 text-blue-500" />
          Upcoming Reminders
        </h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <div>
                <h3 className="font-medium text-red-800">Hepatitis A - Overdue</h3>
                <p className="text-red-700 text-sm">Due date was January 15, 2024</p>
              </div>
            </div>
            <Button variant="destructive">Schedule Now</Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-yellow-500" />
              <div>
                <h3 className="font-medium text-yellow-800">DTaP (4th dose) - Due Soon</h3>
                <p className="text-yellow-700 text-sm">Due date: February 15, 2024</p>
              </div>
            </div>
            <Button>Remind Me</Button>
          </div>
        </div>
      </div>

      {/* Vaccine Information */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Vaccine Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">Why Vaccines Matter</h3>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>• Protect against serious diseases</li>
              <li>• Prevent outbreaks in communities</li>
              <li>• Safe and effective protection</li>
              <li>• Required for school enrollment</li>
            </ul>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="font-medium text-green-800 mb-2">Side Effects</h3>
            <ul className="text-green-700 text-sm space-y-1">
              <li>• Mild soreness at injection site</li>
              <li>• Low-grade fever (normal immune response)</li>
              <li>• Serious reactions are very rare</li>
              <li>• Benefits far outweigh risks</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Upload Vaccination Record</h3>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Drag and drop your file here, or click to browse</p>
              <p className="text-gray-500 text-sm">Supports PDF, JPG, PNG files</p>
            </div>

            <div className="flex space-x-4">
              <Button onClick={() => setShowUploadModal(false)} variant="outline" className="flex-1">
                Cancel
              </Button>
              <Button className="flex-1">Upload</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VaccinationTracker
