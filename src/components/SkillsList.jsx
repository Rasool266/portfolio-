import React, { useState } from 'react'
import './SkillsList.css'

const SkillsList = ({ skills, title }) => {
  const [selectedSkill, setSelectedSkill] = useState(null)

  const handleSkillClick = (index) => {
    if (selectedSkill === index) {
      setSelectedSkill(null) // Toggle off if already selected
    } else {
      setSelectedSkill(index)
    }
  }

  return (
    <div className="skills-list-container">
      {title && <h3 className="skills-title">{title}</h3>}
      <p className="skills-hint">Click or tap on any skill to see proficiency level</p>
      <ul className="skills-list">
        {skills.map((skill, index) => {
          const skillName = typeof skill === 'string' ? skill : skill.name
          const skillPercentage = typeof skill === 'object' ? skill.percentage : null
          const isSelected = selectedSkill === index

          return (
            <li
              key={index}
              className={`skill-item ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSkillClick(index)}
              onTouchStart={(e) => {
                e.currentTarget.classList.add('touch-active')
              }}
              onTouchEnd={(e) => {
                setTimeout(() => {
                  e.currentTarget.classList.remove('touch-active')
                }, 200)
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleSkillClick(index)
                }
              }}
              aria-label={`${skillName} - Click to see proficiency level`}
            >
              <div className="skill-name">{skillName}</div>
              {isSelected && skillPercentage !== null && (
                <div className="skill-percentage">
                  <div className="percentage-value">{skillPercentage}%</div>
                  <div className="percentage-bar">
                    <div
                      className="percentage-fill"
                      style={{ width: `${skillPercentage}%` }}
                      role="progressbar"
                      aria-valuenow={skillPercentage}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default SkillsList

