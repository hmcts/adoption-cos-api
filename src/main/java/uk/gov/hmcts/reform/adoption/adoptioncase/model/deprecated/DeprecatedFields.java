package uk.gov.hmcts.reform.adoption.adoptioncase.model.deprecated;

import com.fasterxml.jackson.annotation.JsonUnwrapped;
import lombok.Data;
import uk.gov.hmcts.ccd.sdk.api.CCD;
import uk.gov.hmcts.ccd.sdk.type.Document;
import uk.gov.hmcts.ccd.sdk.type.DynamicList;
import uk.gov.hmcts.ccd.sdk.type.ListValue;
import uk.gov.hmcts.ccd.sdk.type.YesOrNo;
import uk.gov.hmcts.reform.adoption.adoptioncase.model.access.DefaultAccess;
import uk.gov.hmcts.reform.adoption.adoptioncase.model.access.SystemUpdateOnlyAccess;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

import static uk.gov.hmcts.ccd.sdk.type.FieldType.Collection;
import static uk.gov.hmcts.ccd.sdk.type.FieldType.DynamicRadioList;
import static uk.gov.hmcts.ccd.sdk.type.FieldType.FixedRadioList;
import static uk.gov.hmcts.ccd.sdk.type.FieldType.MultiSelectList;
import static uk.gov.hmcts.ccd.sdk.type.FieldType.TextArea;

@Data
public class DeprecatedFields {

    @Deprecated
    @CCD(
        label = "is Child Represented By Guardian",
        access = {SystemUpdateOnlyAccess.class}
    )
    private YesOrNo isChildRepresentedByGuardian;

    @Deprecated
    @JsonUnwrapped(prefix = "localGuardian")
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private Guardian localGuardian;

    @Deprecated
    @CCD(
        label = "Is the child represented by a solicitor?",
        access = {SystemUpdateOnlyAccess.class}
    )
    private YesOrNo isChildRepresentedBySolicitor;

    @Deprecated
    @CCD(
        typeOverride = Collection,
        typeParameterOverride = "AdoptionOrderData",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<AdoptionOrderData>> adoptionOrderList;

    @Deprecated
    @JsonUnwrapped(prefix = "childSolicitor")
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private Solicitor childSolicitor;

    @Deprecated
    @CCD(
        label = "Is the birth mother represented by a solicitor?",
        access = {SystemUpdateOnlyAccess.class}
    )
    private YesOrNo isBirthMotherRepresentedBySolicitor;

    @Deprecated
    @JsonUnwrapped(prefix = "motherSolicitor")
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private Solicitor birthMotherSolicitor;

    @Deprecated
    @CCD(
        label = "Is the birth father represented by a solicitor?",
        access = {SystemUpdateOnlyAccess.class}
    )
    private YesOrNo isBirthFatherRepresentedBySolicitor;

    @Deprecated
    @JsonUnwrapped(prefix = "fatherSolicitor")
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private Solicitor birthFatherSolicitor;

    @Deprecated
    @JsonUnwrapped(prefix = "otherParentSolicitor")
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private Solicitor otherParentSolicitor;

    @Deprecated
    @JsonUnwrapped(prefix = "solicitor")
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private Solicitor solicitor;

    @Deprecated
    @CCD(label = "Name of the judge",
        access = {SystemUpdateOnlyAccess.class})
    private String allocatedJudge;

    @Deprecated
    @CCD(
        label = "Notes",
        typeOverride = Collection,
        typeParameterOverride = "CaseNote",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<CaseNote>> caseNote;

    @Deprecated
    @CCD(
        label = "Add a Case Note",
        access = {SystemUpdateOnlyAccess.class}
    )
    private CaseNote note;

    @Deprecated
    @CCD(access = {SystemUpdateOnlyAccess.class},
        label = "What information do you need?\n",
        typeOverride = MultiSelectList,
        typeParameterOverride = "FurtherInformation")
    private Set<FurtherInformation> furtherInformation;

    @Deprecated
    @JsonUnwrapped
    @CCD(
        label = "Enter hearing details",
        access = {SystemUpdateOnlyAccess.class}
    )
    private ManageHearingDetails manageHearingDetails = new ManageHearingDetails();

    @Deprecated
    @CCD(
        label = "Vacated hearings",
        typeOverride = Collection,
        typeParameterOverride = "ManageHearingDetails",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<ManageHearingDetails>> vacatedHearings;

    @Deprecated
    @CCD(
        label = "Adjourned hearing",
        typeOverride = Collection,
        typeParameterOverride = "ManageHearingDetails",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<ManageHearingDetails>> adjournHearings;

    @Deprecated
    @CCD(
        label = "New hearing",
        typeOverride = Collection,
        typeParameterOverride = "ManageHearingDetails",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<ManageHearingDetails>> newHearings;

    @Deprecated
    @CCD(
        typeOverride = Collection,
        typeParameterOverride = "ManageOrdersData",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<ManageOrdersData>> manageOrderList;

    @Deprecated
    @CCD(
        typeOverride = Collection,
        typeParameterOverride = "DirectionsOrderData",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<DirectionsOrderData>> directionsOrderList;

    @Deprecated
    @JsonUnwrapped
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private ManageOrdersData manageOrdersData;

    @Deprecated
    @JsonUnwrapped
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private AdoptionOrderData adoptionOrderData;

    @Deprecated
    @JsonUnwrapped
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private DirectionsOrderData directionsOrderData;

    @Deprecated
    @CCD(
        access = {SystemUpdateOnlyAccess.class},
        typeOverride = DynamicRadioList,
        label = "Select a hearing you want to vacate\n"
    )
    private DynamicList hearingListThatCanBeVacated;

    @Deprecated
    @CCD(
        access = {SystemUpdateOnlyAccess.class},
        typeOverride = DynamicRadioList,
        label = "Select a hearing you want to adjourn\n"
    )
    private DynamicList hearingListThatCanBeAdjourned;

    @Deprecated
    @CCD(
        access = {SystemUpdateOnlyAccess.class},
        typeOverride = DynamicRadioList,
        label = "Who do you need to contact\n",
        typeParameterOverride = "SeekFurtherInformationList"
    )
    private DynamicList seekFurtherInformationList;

    @Deprecated
    @CCD(access = {SystemUpdateOnlyAccess.class},
        label = "List the documents you need",
        typeOverride = TextArea)
    private String askForAdditionalDocumentText;

    @Deprecated
    @CCD(access = {SystemUpdateOnlyAccess.class},
        label = "List the questions you want to ask",
        typeOverride = TextArea)
    private String askAQuestionText;

    @Deprecated
    @CCD(label = "When is the information needed by?",
        access = {SystemUpdateOnlyAccess.class,
            DefaultAccess.class}
    )
    private LocalDateTime seekInformationNeededDate;

    @Deprecated
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private Document seekFurtherInformationDocument;

    @Deprecated
    @CCD(
        access = {SystemUpdateOnlyAccess.class},
        label = "Select the order you want to review"
    )
    private DynamicList checkAndSendOrderDropdownList;


    // ------------------- Send And Reply Messages Objects Start ----------------- //
    @Deprecated
    @CCD(
        label = "Do you want to send or reply to a message?",
        access = {SystemUpdateOnlyAccess.class},
        typeOverride = FixedRadioList,
        typeParameterOverride = "MessagesAction")
    private MessageSendDetails.MessagesAction messageAction;

    @Deprecated
    @CCD(
        access = {SystemUpdateOnlyAccess.class},
        label = "Reply a message\n"
    )
    private DynamicList replyMsgDynamicList;

    @Deprecated
    @CCD(access = {SystemUpdateOnlyAccess.class})
    @JsonUnwrapped
    private MessageSendDetails messageSendDetails;

    @Deprecated
    @CCD(
        access = { SystemUpdateOnlyAccess.class}
    )
    @JsonUnwrapped
    private SelectedMessage selectedMessage;

    @Deprecated
    @CCD(
        label = "Do you want to attach documents from this case?",
        access = {SystemUpdateOnlyAccess.class}
    )
    private YesOrNo sendMessageAttachDocument;

    @Deprecated
    @CCD(
        access = {SystemUpdateOnlyAccess.class},
        label = "Select a document"
    )
    private DynamicList attachDocumentList;

    @Deprecated
    @CCD(
        label = "Open messages",
        typeOverride = Collection,
        typeParameterOverride = "MessageSendDetails",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<MessageSendDetails>> listOfOpenMessages;

    @Deprecated
    @CCD(
        label = "Closed Messages",
        typeOverride = Collection,
        typeParameterOverride = "MessageSendDetails",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<MessageSendDetails>> closedMessages;
    // ------------------- Send And Reply Messages Objects End ----------------- //

    @Deprecated
    @CCD(
        label = "Orders",
        typeOverride = Collection,
        typeParameterOverride = "OrderData",
        access = {SystemUpdateOnlyAccess.class}
    )
    private List<ListValue<OrderData>> commonOrderList;

    @Deprecated
    @CCD(
        label = "Review Order",
        access = { SystemUpdateOnlyAccess.class}
    )
    @JsonUnwrapped
    private SelectedOrder selectedOrder;

    @Deprecated
    @CCD(
        label = "Do you want to serve the order or return for amendments?",
        access = {SystemUpdateOnlyAccess.class},
        typeOverride = FixedRadioList,
        typeParameterOverride = "OrderCheckAndSend"
    )
    private OrderCheckAndSend orderCheckAndSend;

    @Deprecated
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private String seekFurtherInformationDocumentSubmitterName;

    @Deprecated
    @CCD(access = {SystemUpdateOnlyAccess.class})
    private YesOrNo seekFurtherInformationAdopOrLaSelected;
}
