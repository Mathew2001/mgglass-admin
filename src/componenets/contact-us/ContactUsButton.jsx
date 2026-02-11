import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllContactUs } from '../../redux/actions/contactUsActions'
import ContactsUsAll from './ContactsUsAll'
import Search from '../Search'

const ContactUsButton = () => {
  const dispatch = useDispatch()
  const { contactUs } = useSelector((state) => state.contactUsReducer)
  const [isCompleted, setIsCompleted] = useState(false)
  const [isInProgress, setIsInProgress] = useState(false)
  const [isPending, setIsPending] = useState(false)

  const HandleButtons = (action) => {
    switch (action) {
      case 'completed':
        setIsCompleted(!isCompleted)
        setIsInProgress(false)
        setIsPending(false)
        break
      case 'in progress':
        setIsCompleted(false)
        setIsInProgress(!isInProgress)
        setIsPending(false)
        break
      case 'pending':
        setIsCompleted(false)
        setIsInProgress(false)
        setIsPending(!isPending)
        break
      case 'all':
        setIsCompleted(false)
        setIsInProgress(false)
        setIsPending(false)
        break
    }
  }
  useEffect(() => {
    dispatch(getAllContactUs())
  }, [dispatch])

  const completedContactUs = contactUs.filter((contactUs) => contactUs.status === 'completed') || []
  const inProgressContactUs = contactUs.filter((contactUs) => contactUs.status === 'in progress') || []
  const pendingContactUs = contactUs.filter((contactUs) => contactUs.status === 'pending') || []

  return (
    <div className="container mt-4" dir="rtl">
      <button className="btn btn-primary m-2" onClick={() => HandleButtons('all')}>כל הפניות</button>
      <button className="btn btn-primary m-2" onClick={() => HandleButtons('completed')}>פניות משתמשים שהסתימו בהצלחה</button>
      <button className="btn btn-primary m-2" onClick={() => HandleButtons('in progress')}>פניות משתמשים בביצוע</button>
      <button className="btn btn-primary m-2" onClick={() => HandleButtons('pending')}>פניות משתמשים שממתינות לביצוע</button>
      <Search data={contactUs} searchBy="name" cardComponent="ContactUsCard" />
      <ContactsUsAll contactUs={contactUs} title="כל הפניות" />
      {isCompleted && (
        <ContactsUsAll contactUs={completedContactUs} title="פניות משתמשים שהסתימו בהצלחה" />
      )}
      {isInProgress && (
        <ContactsUsAll contactUs={inProgressContactUs} title="פניות משתמשים בביצוע" />
      )}
      {isPending && (
        <ContactsUsAll contactUs={pendingContactUs} title="פניות משתמשים שממתינות לביצוע" />
      )}
    </div>
  )
}

export default ContactUsButton