import useBusinessSubmit from "../hooks/useBusinessSubmit";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Form from "../componenets/inputs/forms/Form";
import SubForm from "../componenets/inputs/forms/SubForm";
import InputArea from "../componenets/inputs/InputArea";
import { useEffect } from "react";
import { getBusiness } from "../redux/actions/businessActions";
import { useDispatch } from "react-redux";
import ImageUploader from "../componenets/inputs/ImageUploader";
import BusinessHoursInput from "../componenets/inputs/BusinessHoursInput";
import { FormProvider } from "react-hook-form";

const Business = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { onSubmit, register, handleSubmit, errors, reset, control, setValue } = useBusinessSubmit(id);

  const { business, loading } = useSelector((state) => state.businessReducer);

  useEffect(() => {
    dispatch(getBusiness());
  }, [dispatch]);

  useEffect(() => {
    if (business) {
      reset({
        businessName: business?.businessName || '',
        businessAddress: {
          he: business?.businessAddress?.he || '',
          en: business?.businessAddress?.en || '',
        },
        businessPhone: business?.businessPhone || '',
        businessEmail: business?.businessEmail || '',
        businessWhatsapp: business?.businessWhatsapp || '',
        businessLogo: business?.businessLogo || '',
        businessHours: business?.businessHours || [],
      });
    }
  }, [business, reset]);
  if (!business || loading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <div className="col-md-6 col-12">
        <FormProvider {...{ register, handleSubmit, errors, reset, control, setValue }}>
          <Form subForms={[
            {
              title: "פרטי העסק",
              gridCols: 1,
              children: [
                {
                  component: InputArea,
                  props: {
                    register: register,
                    name: "businessName",
                    label: "שם העסק",
                    type: "text",
                    placeholder: "שם העסק",
                  }
                },
                {
                  component: InputArea,
                  props: {
                    register: register,
                    name: "businessAddress.he",
                    label: "כתובת בעברית",
                    type: "text",
                    placeholder: "כתובת בעברית",
                    rules: {
                      required: true,
                      pattern: {
                        value: /^[\u0590-\u05FF\s.,]+$/,
                        message: "נא להזין טקסט בעברית בלבד",
                      },
                    },
                  }
                },
                {
                  component: InputArea,
                  props: {
                    register: register,
                    name: "businessAddress.en",
                    label: "כתובת באנגלית",
                    type: "text",
                    placeholder: "כתובת באנגלית",
                    rules: {
                      required: true,
                      pattern: {
                        value: /^[a-zA-Z\s.,]+$/,
                        message: "נא להזין טקסט באנגלית בלבד",
                      },
                    },
                  }
                },
                {
                  component: InputArea,
                  props: {
                    register: register,
                    name: "businessPhone",
                    label: "טלפון",
                    type: "text",
                    placeholder: "טלפון",
                  }
                },
                {
                  component: InputArea,
                  props: {
                    register: register,
                    name: "businessWhatsapp",
                    label: "מספר וואטסאפ",
                    type: "text",
                    placeholder: "מספר וואטסאפ",
                  }
                },
                {
                  component: InputArea,
                  props: {
                    register: register,
                    name: "businessEmail",
                    label: "דואר אלקטרוני",
                    type: "email",
                    placeholder: "דואר אלקטרוני",
                  }
                },
                {
                  component: ImageUploader,
                  props: {
                    control: control,
                    name: "businessLogo",
                    ImageTitle: "לוגו",
                  }
                },
                {
                  component: BusinessHoursInput,
                  props: {
                    control: control,
                    register: register,
                    name: "businessHours",
                  }
                }
              ]
            }
          ]} renderSubForms={(subForm, index) => (
            <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols} />
          )} handleSubmit={handleSubmit} onSubmit={onSubmit} buttonText="עריכת פרטי העסק" buttonClass="btn-gray-light col-12" />
        </FormProvider>
      </div>
    </div>
  )
}

export default Business;