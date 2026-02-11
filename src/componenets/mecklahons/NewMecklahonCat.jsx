import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import useMecklahonCatSubmit from '../../hooks/useMecklahonCatSubmit'
import { useParams } from 'react-router-dom'
import { getMeklahonCatById } from '../../redux/actions/mecklahons/mecklahonCatActions'
import LinkButton from '../buttons/LinkButton'
import ROUTES from '../../const'
import Form from '../inputs/forms/Form'
import SubForm from '../inputs/forms/SubForm'
import InputArea from '../inputs/InputArea'
import TextArea from '../inputs/TextArea'
import ImageUploader from '../inputs/ImageUploader'

const NewMecklahonCat = () => {
  const { id } = useParams()
  const { handleSubmit, register, errors, onSubmit, reset, control } = useMecklahonCatSubmit(id)
  const dispatch = useDispatch()
  const { mecklahonCat } = useSelector((state) => state.mecklahonCatReducer)

  useEffect(() => {
    if (id) {
      dispatch(getMeklahonCatById(id))
    }
  }, [dispatch, id])

  useEffect(() => {
    if(!id) return
    if(mecklahonCat){
      reset({
        name: {
          he: mecklahonCat?.name?.he || '',
          en: mecklahonCat?.name?.en || '',
        },
        description: {
          he: mecklahonCat?.description?.he || '',
          en: mecklahonCat?.description?.en || '',
        },
        imageGallery: mecklahonCat?.imageGallery || {},
      })
    }
  }, [id, mecklahonCat])

  return (
    <div className="container mt-4" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <LinkButton text="חזרה" to={ROUTES.MECKLAHON_LAYOUT} className="btn btn-primary" />
          </div>
          <Form subForms={[
            {
              title: 'מקלחון קטגוריה',
              gridCols: 1,
              children: [
                {
                  component: InputArea,
                  props: {
                    label: 'שם בעברית',
                    name: 'name.he',
                    register: register,
                    errors: errors,
                    rules: { required: true,
                      pattern: {
                        value: /^[\u0590-\u05FF\s0-9]+$/,
                        message: 'נא להזין טקסט בעברית בלבד'
                      }
                    }
                  }
                },
                {
                  component: InputArea,
                  props: {
                    label: 'שם באנגלית',
                    name: 'name.en',
                    register: register,
                    errors: errors,
                    rules: { required: true,
                      pattern: {
                        value: /^[a-zA-Z\s0-9]+$/,
                        message: 'נא להזין טקסט באנגלית בלבד'
                      }
                    },
                    dir: 'ltr'
                  }
                },
                {
                  component: TextArea,
                  props: {
                    label: 'תיאור בעברית',
                    name: 'description.he',
                    register: register,
                    errors: errors,
                    rules: { required: true,
                      pattern: {
                        value: /^[\u0590-\u05FF\s0-9]+$/,
                        message: 'נא להזין טקסט בעברית בלבד'
                      }
                    }
                  }
                },
                {
                  component: TextArea,
                  props: {
                    label: 'תיאור באנגלית',
                    name: 'description.en',
                    register: register,
                    errors: errors,
                    rules: { required: true,
                      pattern: {
                        value: /^[a-zA-Z\s0-9]+$/,
                        message: 'נא להזין טקסט באנגלית בלבד'
                      }
                    },
                    dir: 'ltr'
                  }
                },
                {
                  component: ImageUploader,
                  props: {
                    control: control,
                    name: 'imageGallery',
                    ImageTitle: 'תמונות',
                    rules: { required: true }
                  }
                }
              ]
            }
          ]} renderSubForms={(subForm, index) => (
            <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols} />
          )} onSubmit={onSubmit} handleSubmit={handleSubmit} buttonText={id ? 'ערוך קטגוריה' : 'הוסף קטגוריה'} buttonClass="btn btn-primary" />
        </div>
      </div>
    </div>
  )
}

export default NewMecklahonCat