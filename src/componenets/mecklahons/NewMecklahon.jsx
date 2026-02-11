import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import useMecklahonSubmit from '../../hooks/useMecklahonSubmit'
import { useParams } from 'react-router-dom'
import { getMeklahonById } from '../../redux/actions/mecklahons/mecklahonActions'
import LinkButton from '../buttons/LinkButton'
import { getAllMeklahonCat } from '../../redux/actions/mecklahons/mecklahonCatActions'
import ROUTES from '../../const'
import Form from '../inputs/forms/Form'
import SubForm from '../inputs/forms/SubForm'
import InputArea from '../inputs/InputArea'
import TextArea from '../inputs/TextArea'
import MultiImageUploader from '../inputs/MultiImageUploader'
import SelectorInput from '../inputs/SelectorInput'

const NewMecklahon = () => {
  const { id } = useParams()
  const { handleSubmit, register, errors, onSubmit, reset, control } = useMecklahonSubmit(id)
  const dispatch = useDispatch()
  const { mecklahon } = useSelector((state) => state.mecklahonReducer)
  const { mecklahonCats } = useSelector((state) => state.mecklahonCatReducer)
  useEffect(() => {
    if (id) {
      dispatch(getMeklahonById(id))
    }
    dispatch(getAllMeklahonCat())
  }, [dispatch, id])

  useEffect(() => {
    if (!id) return
    if (mecklahon) {
      reset({
        name: {
          he: mecklahon?.name?.he || '',
          en: mecklahon?.name?.en || '',
        },
        description: {
          he: mecklahon?.description?.he || '',
          en: mecklahon?.description?.en || '',
        },
        imageGallery: mecklahon?.imageGallery || {},
        mecklahonCatId: mecklahon?.mecklahonCatId || '',
      })
    }
  }, [id, mecklahon])

if(!mecklahonCats) return <div>Loading...</div>

  return (
    <div className="container mt-4" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <LinkButton text="חזרה" to={ROUTES.MECKLAHON_LAYOUT} className="btn btn-primary" />
          </div>
          <Form subForms={[
            {
              title: 'מקלחון',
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
                    },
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
                  component: MultiImageUploader,
                  props: {
                    name: 'imageGallery',
                    control: control,
                    title: 'תמונות',
                    max: 5,
                    rules: { required: true }
                  }
                },
                {
                  component: SelectorInput,
                  props: {
                    name: 'mecklahonCatId',
                    label: 'קטגוריה',
                    register: register,
                    items: mecklahonCats,
                    valueKey: '_id',
                    labelKey: 'name',
                    language: 'he',
                    errors: errors,
                    rules: { required: true }
                  }
                }
              ]
            }
          ]} renderSubForms={(subForm, index) => (
            <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols} />
          )} onSubmit={onSubmit} handleSubmit={handleSubmit} buttonText={id ? 'ערוך מקלחון' : 'הוסף מקלחון'} buttonClass="btn btn-primary" />
        </div>
      </div>
    </div>
  )
}

export default NewMecklahon