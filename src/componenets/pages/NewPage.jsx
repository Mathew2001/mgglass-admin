import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import usePageSubmit from '../../hooks/usePageSubmit'
import { useParams, useLocation } from 'react-router-dom'
import { getPageById } from '../../redux/actions/PageActions'
import Form from '../inputs/forms/Form'
import SubForm from '../inputs/forms/SubForm'
import InputArea from '../inputs/InputArea'
import LinkButton from '../buttons/LinkButton'
import SectionsEditor from '../inputs/SectionsEditor'
import { ROUTE_PATHS } from '../../const'
import { REGEX } from '../../const'

const NewPage = () => {
  const { id } = useParams();
  const { onSubmit, register, handleSubmit, errors, reset, control } = usePageSubmit(id);
  const dispatch = useDispatch();
  
  const { pageById } = useSelector((state) => state.pageReducer);

  useEffect(() => {
    if (id) {
      dispatch(getPageById(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if(!id)
    {
      reset({
          slug: '',
          sections: [],
          pageName: {
              he: '',
              en: '',
          },
      });
      return;
    };
    if(pageById) {
      reset({
        slug: pageById.slug||'',
        sections: pageById.sections||[],
        pageName: 
        {
          he: pageById.pageName?.he || '',
          en: pageById.pageName?.en || '',
        },
      });
    }
  }, [reset,id,pageById]);


  if (id&&!pageById) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {/* <LinkButton text="חזרה לדף הבית" to={"/admin/" + ROUTE_PATHS.ADMIN_DASHBOARD} className="btn btn-primary" /> */}
      <Form
        subForms={[
          {
            title: 'דף',
            children: [
              {
                component: InputArea,
                props: {
                  register,
                  name: 'slug',
                  label: 'קיצור',
                  errors,
                },
              }
            ],
          },
          {
            title: 'שם הדף',
            children: [
              {
                component: InputArea,
                props: {
                  register,
                  name: 'pageName.he',
                  label: 'שם הדף בעברית',
                  errors,
                  rules: {
                    required: true,
                    pattern: {
                      value: REGEX.HEBREW_REGEX,
                      message: 'נא להזין טקסט בעברית בלבד',
                    },
                  },
                },
              },
              {
                component: InputArea,
                props: {
                  register,
                  name: 'pageName.en',
                  label: 'שם הדף באנגלית',
                  errors,
                  rules: {
                    required: true,
                    pattern: {
                      value: REGEX.ENGLISH_REGEX,
                      message: 'נא להזין טקסט באנגלית בלבד',
                    },
                  },
                  dir: 'ltr',
                },
              },
            ],
          },
          {
            title: 'פסקאות',
            children: [
              {
                component: SectionsEditor,
                props: {
                  control,
                  register,
                  errors,
                },
              },
            ],
            gridCols: 1,
          },
        ]}
        renderSubForms={(subForm, index) => (
          <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols}  />
        )}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        buttonText={id ? 'עריכת דף' : 'הוספת דף'}
      />
    </div>
  )
}

export default NewPage