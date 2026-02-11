import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import useMakotSubmit from '../../hooks/useMakotSubmit'
import { useParams } from 'react-router-dom'
import { getMakotById } from '../../redux/actions/makot/makotActions'
import LinkButton from '../buttons/LinkButton'
//import SingleImageUploader from '../inputs/SingleImageUploader'
//import imageService from '../../redux/services/imageServices'
import MultiImageUploader from '../inputs/MultiImageUploader'

import { getAllMakotCat } from '../../redux/actions/makot/makotCatActions'
import ROUTES from '../../const'
import Form from '../inputs/forms/Form'
import SubForm from '../inputs/forms/SubForm'
import InputArea from '../inputs/InputArea'
import TextArea from '../inputs/TextArea'
import ImageUploader from '../inputs/ImageUploader'
import SelectorInput from '../inputs/SelectorInput'


const NewMakot = () => {
  const { id } = useParams()
  const { handleSubmit, register, errors, onSubmit, reset, control } = useMakotSubmit(id)
  const dispatch = useDispatch()
  const { makot } = useSelector((state) => state.makotReducer)
  const { makotCats } = useSelector((state) => state.makotCatReducer)

  useEffect(() => {
    if (id) {
      dispatch(getMakotById(id))
    }
  }, [dispatch, id])

  useEffect(() => {
    dispatch(getAllMakotCat())
  }, [dispatch])



  useEffect(() => {
    if (!id) return
    if (makot) {
      reset({
        name: {
          he: makot?.name?.he || '',
          en: makot?.name?.en || '',
        },
        description: {
          he: makot?.description?.he || '',
          en: makot?.description?.en || '',
        },
        imageGallery: makot?.imageGallery || [],
        makotCatId: makot?.makotCatId || '',
      })
    }
  }, [id, makot])

if(!makotCats) return <div>Loading...</div>

  return (
    <div className="container mt-4" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <LinkButton text="חזרה" to={ROUTES.MAKOT_LAYOUT} className="btn btn-primary" />
          </div>   
          <Form subForms={[
            {
              title: 'מעקה',
              gridCols: 1,
              children: [
                {
                  component: InputArea,
                  props: {
                    label: 'שם',
                    name: 'name.he',
                    register: register,
                    errors: errors,
                    rules: { 
                      required: true,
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
                    rules: { 
                      required: true,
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
                    rules: { 
                      required: true,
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
                    rules: { 
                      required: true,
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
                    name: 'makotCatId',
                    label: 'קטגוריה',
                    register: register,
                    items: makotCats,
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
          )} onSubmit={onSubmit} handleSubmit={handleSubmit} buttonText="שמור" buttonClass="btn btn-primary" />
        </div>
      </div>
    </div>
  )
}

export default NewMakot