package uk.gov.hmcts.reform.adoption.adoptioncase.model.deprecated;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import uk.gov.hmcts.ccd.sdk.api.CCD;

import static uk.gov.hmcts.ccd.sdk.type.FieldType.TextArea;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Deprecated
public class ManageOrdersDataAdditionalParagraph {
    @CCD(hint = "Copy and paste or type any additional orders directly into the text box. "
        + "You can include any orders for step parents, for example, or inclusion of other parties to attend.",
        typeOverride = TextArea)
    private String additionalParagraphTA;
}
