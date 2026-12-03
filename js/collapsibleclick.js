/**
 * Created by danni on 1/19/18.
 */
 $(document).ready(function(){
    $('.timeline-title').click(function(e) {
        $('.timeline').children('li').removeClass('open');
        $(this).parent().parent().addClass('open');
        $(this).next().slideToggle();
        $(this).next().next().next().slideToggle();
    });

    $(".projects-list li").find(".row").on('click',function(){
        $('.projects-list>li >div:nth-child(2)').removeClass('open');
        $(this).closest("li").find(".details").slideToggle();
        console.log($(this).closest("li").find(".details"));
        // .stop(true, true)
        // .animate({
        //     height:"toggle",
        //     opacity:"toggle"
        // },320);
    });
    $('#year').val('All Years');
    $('#year').change(function() {
        var picker = $(this).val();
        console.log( picker);
        if(picker==="allyear"){
            $('.pubitems>*').fadeIn();
        }else{
            $('.pubitems>.publication').hide();
            $('.pubitems>#' +picker).fadeIn();
        }
    });

    // $(".pubitems>.publication>.item>.pubmain>.pubassets>a.pubcollapse").click(function(e){
    //     console.log($(this).parent().parent().next("div"));
    //     $(this).parent().parent().siblings(".pubdetails").slideToggle();
    // });
     $(".pubitems>.publication>.item>.pubmain>.pubclick").click(function(e){
         $(this).parent().siblings(".pubdetails").slideToggle();
     });

     $(function () {
         $('[data-toggle="popover"]').popover()
     })
 });