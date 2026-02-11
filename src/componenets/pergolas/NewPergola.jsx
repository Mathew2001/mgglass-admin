import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import usePergolaSubmit from '../../hooks/usePegolaSubmit'
import { useParams } from 'react-router-dom'
import { getPergolaById } from '../../redux/actions/pergolas/pergolaActions'
import LinkButton from '../buttons/LinkButton'
import { getAllPergolaCat } from '../../redux/actions/pergolas/pergolaCatActions'
import ROUTES from '../../const'
import Form from '../inputs/forms/Form'
import SubForm from '../inputs/forms/SubForm'
import InputArea from '../inputs/InputArea'
import TextArea from '../inputs/TextArea'
import MultiImageUploader from '../inputs/MultiImageUploader'
import SelectorInput from '../inputs/SelectorInput'

const NewPergola = () => {
  const { id } = useParams()
  const { handleSubmit, register, errors, onSubmit, reset, control } = usePergolaSubmit(id)
  const dispatch = useDispatch()
  const { pergola } = useSelector((state) => state.pergolaReducer)
  const { pergolaCats } = useSelector((state) => state.pergolaCatReducer)
  useEffect(() => {
    if (id) {
      dispatch(getPergolaById(id))
    }
    dispatch(getAllPergolaCat())
  }, [dispatch, id])

  useEffect(() => {
    if (!id) return
    if (pergola) {
      reset({
        name: {
          he: pergola?.name?.he || '',
          en: pergola?.name?.en || '',
        },
        description: {
          he: pergola?.description?.he || '',
          en: pergola?.description?.en || '',
        },
        imageGallery: pergola?.imageGallery || [],
        pergolaCatId: pergola?.pergolaCatId || '',
      })
    }
  }, [id, pergola])

  if(!pergolaCats) return <div>Loading...</div>
  return (
    <div className="container mt-4" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <LinkButton text="חזרה" to={ROUTES.PERGOLA_LAYOUT} className="btn btn-primary" />
          </div>   
          <Form subForms={[
            {
              title: 'פרגולה',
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
                    label: 'קטגוריה',
                    name: 'pergolaCatId',
                    register: register,
                    items: pergolaCats,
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
          )} onSubmit={onSubmit} handleSubmit={handleSubmit} buttonText={id ? 'ערוך פרגולה' : 'הוסף פרגולה'} buttonClass="btn btn-primary" />
        </div>
      </div>
    </div>
  )
}

export default NewPergola